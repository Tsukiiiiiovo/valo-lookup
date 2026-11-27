$target = Join-Path $PSScriptRoot '.dev.vars'
Write-Host ''
Write-Host '=== Cloudflare API token ===' -ForegroundColor Cyan
Write-Host 'Paste the token below (input is hidden), then press Enter.'
Write-Host ''
$secure = Read-Host -AsSecureString
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
try { $plain = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr) }
if ([string]::IsNullOrWhiteSpace($plain)) {
  Write-Host 'Empty token, nothing saved.' -ForegroundColor Red
} else {
  Set-Content -LiteralPath $target -Value ('CLOUDFLARE_API_TOKEN=' + $plain.Trim()) -Encoding ASCII
  Write-Host ''
  Write-Host ('Saved to ' + $target) -ForegroundColor Green
  Write-Host 'You can close this window and tell the agent.' -ForegroundColor Green
}
Start-Sleep -Seconds 3
