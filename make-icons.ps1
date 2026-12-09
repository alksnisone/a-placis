Add-Type -AssemblyName System.Drawing
$root = $PSScriptRoot
foreach ($n in 180, 192, 512) {
  $bmp = New-Object Drawing.Bitmap $n, $n
  $g = [Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'; $g.TextRenderingHint = 'AntiAliasGridFit'
  $rect = New-Object Drawing.Rectangle 0, 0, $n, $n
  $bg = New-Object Drawing.Drawing2D.LinearGradientBrush $rect, ([Drawing.Color]::FromArgb(59,36,102)), ([Drawing.Color]::FromArgb(19,13,38)), 90
  $g.FillRectangle($bg, $rect)
  $s = $n / 100.0
  # saule
  $sun = New-Object Drawing.Drawing2D.LinearGradientBrush (New-Object Drawing.Rectangle ([int](30*$s)), ([int](14*$s)), ([int](40*$s)), ([int](40*$s))), ([Drawing.Color]::FromArgb(255,179,71)), ([Drawing.Color]::FromArgb(255,79,109)), 90
  $g.FillEllipse($sun, 30*$s, 14*$s, 40*$s, 40*$s)
  # zeme
  $g.FillRectangle((New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(36,28,68))), 0, 66*$s, $n, 34*$s)
  # auto virsbūve
  $body = New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(255,122,69))
  $pts = @(
    (New-Object Drawing.PointF (14*$s), (66*$s)), (New-Object Drawing.PointF (14*$s), (55*$s)),
    (New-Object Drawing.PointF (28*$s), (51*$s)), (New-Object Drawing.PointF (38*$s), (40*$s)),
    (New-Object Drawing.PointF (64*$s), (40*$s)), (New-Object Drawing.PointF (75*$s), (51*$s)),
    (New-Object Drawing.PointF (86*$s), (54*$s)), (New-Object Drawing.PointF (86*$s), (66*$s)))
  $g.FillPolygon($body, $pts)
  $win = New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(111,195,255))
  $g.FillPolygon($win, @((New-Object Drawing.PointF (32*$s),(51*$s)),(New-Object Drawing.PointF (40*$s),(44*$s)),(New-Object Drawing.PointF (49*$s),(44*$s)),(New-Object Drawing.PointF (49*$s),(51*$s))))
  $g.FillPolygon($win, @((New-Object Drawing.PointF (53*$s),(51*$s)),(New-Object Drawing.PointF (53*$s),(44*$s)),(New-Object Drawing.PointF (62*$s),(44*$s)),(New-Object Drawing.PointF (70*$s),(51*$s))))
  $tire = New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(25,18,45))
  $rim = New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(220,214,240))
  foreach ($cx in 30, 70) {
    $g.FillEllipse($tire, ($cx-9)*$s, 57*$s, 18*$s, 18*$s)
    $g.FillEllipse($rim, ($cx-4)*$s, 62*$s, 8*$s, 8*$s)
  }
  # uzraksts
  $font = New-Object Drawing.Font 'Arial Black', ([single](13*$s)), ([Drawing.FontStyle]::Bold), ([Drawing.GraphicsUnit]::Pixel)
  $fmt = New-Object Drawing.StringFormat; $fmt.Alignment = 'Center'
  $g.DrawString('A-PLACIS', $font, (New-Object Drawing.SolidBrush ([Drawing.Color]::FromArgb(247,242,255))), (New-Object Drawing.RectangleF 0, (78*$s), $n, (20*$s)), $fmt)
  $g.Dispose()
  $bmp.Save("$root\icon-$n.png", [Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}
Write-Output "ikonas gatavas"
