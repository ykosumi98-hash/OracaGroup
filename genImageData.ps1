$files = Get-ChildItem -Path "$PSScriptRoot\assets" -File
$map = @{}
foreach ($f in $files) {
    $bytes = [System.IO.File]::ReadAllBytes($f.FullName)
    $b64 = [Convert]::ToBase64String($bytes)
    $map[$f.Name] = "data:image/png;base64,$b64"
}
$json = $map | ConvertTo-Json -Compress
$jsContent = "const imageData = $json;"
Set-Content -Path "$PSScriptRoot\imageData.js" -Value $jsContent -Encoding UTF8
