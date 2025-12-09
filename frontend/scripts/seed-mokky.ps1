param(
    [string]$BaseUrl = 'https://743fb5234900e3d7.mokky.dev'
)

$products = @(
    @{ title = 'Беспроводные наушники Pro'; category = 'Электроника'; price = 14990; image = 'https://via.placeholder.com/400x300?text=Наушники' },
    @{ title = 'Хлопковая футболка (Оверсайз)'; category = 'Одежда'; price = 2490; image = 'https://via.placeholder.com/400x300?text=Футболка' },
    @{ title = 'Книга: Введение в JS'; category = 'Книги'; price = 1990; image = 'https://via.placeholder.com/400x300?text=Книга' }
)

Write-Host "Seeding Mokky at $BaseUrl"
foreach($p in $products){
    $url = "$BaseUrl/items"
    try{
        $json = ConvertTo-Json $p -Depth 10
        $resp = Invoke-RestMethod -Uri $url -Method Post -Body $json -ContentType 'application/json'
        Write-Host "Posted product: $($p.title)"
    } catch {
        Write-Warning "Failed to post product $($p.title): $($_.Exception.Message)"
    }
}

Write-Host "Fetching items to verify..."
try{
    $list = Invoke-RestMethod -Uri "$BaseUrl/items" -Method Get
    Write-Host "Found $($list.Count) items"
    $list | ConvertTo-Json -Depth 5 | Write-Output
} catch {
    Write-Warning "Failed to fetch items: $($_.Exception.Message)"
}
