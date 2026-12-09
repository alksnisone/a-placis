# Uztaisa icon-180/192/512.png no icon.svg (vajag Google Chrome).
Add-Type -AssemblyName System.Drawing
$root = $PSScriptRoot
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$tmp = Join-Path $env:TEMP "aplacis-icon.html"
$shot = Join-Path $env:TEMP "aplacis-icon.png"
$svg = ([Uri](Join-Path $root "icon.svg")).AbsoluteUri
# Chrome logs ir mazāks par loga izmēru, tāpēc zīmē lielākā logā un izgriež 512x512
Set-Content -Encoding utf8 $tmp "<html><body style='margin:0;overflow:hidden;background:#130d26'><img src='$svg' style='display:block;width:512px;height:512px'></body></html>"
& $chrome --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=1 "--screenshot=$shot" "--window-size=700,800" --virtual-time-budget=2000 ([Uri]$tmp).AbsoluteUri 2>$null | Out-Null
$src = [Drawing.Image]::FromFile($shot)
foreach ($n in 180, 192, 512) {
  $bmp = New-Object Drawing.Bitmap $n, $n
  $g = [Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'
  $g.DrawImage($src, (New-Object Drawing.Rectangle 0, 0, $n, $n), (New-Object Drawing.Rectangle 0, 0, 512, 512), 'Pixel')
  $g.Dispose(); $bmp.Save("$root\icon-$n.png", [Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose()
}
$src.Dispose(); Remove-Item $tmp, $shot
Write-Output "ikonas gatavas"
