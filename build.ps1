# Saliek src/index.html + src/style.css + src/cars-data.js + src/game.js vienā index.html failā.
$root = $PSScriptRoot
$html = [IO.File]::ReadAllText("$root\src\index.html", [Text.Encoding]::UTF8)
$css  = [IO.File]::ReadAllText("$root\src\style.css",  [Text.Encoding]::UTF8)
$js   = [IO.File]::ReadAllText("$root\src\game.js",    [Text.Encoding]::UTF8)
$cars = [IO.File]::ReadAllText("$root/src/cars-data.js", [Text.Encoding]::UTF8)
$html = $html.Replace('<script src="cars-data.js"></script>', "<script>`n$cars`n</script>")
$html = $html.Replace('<link rel="stylesheet" href="style.css">', "<style>`n$css`n</style>")
$html = $html.Replace('<script src="game.js"></script>', "<script>`n$js`n</script>")
[IO.File]::WriteAllText("$root\index.html", $html, (New-Object Text.UTF8Encoding $false))
Write-Output "OK: index.html ($([math]::Round((Get-Item "$root\index.html").Length/1KB)) KB)"
# Tīra mape augšupielādei (Netlify Drop / GitHub Pages)
$dist = "$root\telefonam"
New-Item -ItemType Directory -Force $dist | Out-Null
Copy-Item "$root\index.html","$root\manifest.webmanifest","$root\icon-180.png","$root\icon-192.png","$root\icon-512.png" $dist -Force
Write-Output "OK: mape telefonam\ gatava"
