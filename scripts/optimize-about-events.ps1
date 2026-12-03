# Gera cópias leves das fotografias de eventos sem alterar os originais.
Add-Type -AssemblyName System.Drawing

$sourceRoot = Join-Path $PSScriptRoot '..\sobre\images'
$outputRoot = Join-Path $sourceRoot 'web'
$quality = 82L
$maxEdge = 1600
$encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
    Where-Object { $_.MimeType -eq 'image/jpeg' } |
    Select-Object -First 1

foreach ($folder in @('pucgameshow', 'makerfaire', 'estudioriachuelo')) {
    $destination = Join-Path $outputRoot $folder
    New-Item -ItemType Directory -Path $destination -Force | Out-Null
    Get-ChildItem (Join-Path $sourceRoot $folder) -File |
        Where-Object { $_.Extension -match '^\.(jpe?g|png)$' } |
        ForEach-Object {
            $target = Join-Path $destination ($_.BaseName + '.jpg')
            $source = [System.Drawing.Image]::FromFile($_.FullName)
            try {
                $scale = [Math]::Min(1.0, $maxEdge / [double][Math]::Max($source.Width, $source.Height))
                $width = [Math]::Max(1, [int][Math]::Round($source.Width * $scale))
                $height = [Math]::Max(1, [int][Math]::Round($source.Height * $scale))
                $bitmap = New-Object System.Drawing.Bitmap($width, $height)
                try {
                    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
                    try {
                        $graphics.Clear([System.Drawing.Color]::Black)
                        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                        $graphics.DrawImage(
                            $source,
                            [System.Drawing.Rectangle]::new(0, 0, $width, $height),
                            [System.Drawing.Rectangle]::new(0, 0, $source.Width, $source.Height),
                            [System.Drawing.GraphicsUnit]::Pixel
                        )
                    } finally { $graphics.Dispose() }
                    $settings = New-Object System.Drawing.Imaging.EncoderParameters(1)
                    $settings.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, $quality)
                    $bitmap.Save($target, $encoder, $settings)
                    $settings.Dispose()
                    Write-Output "$folder/$($_.Name) -> $([Math]::Round((Get-Item $target).Length / 1KB)) KB"
                } finally { $bitmap.Dispose() }
            } finally { $source.Dispose() }
        }
}
