$git = "C:\Program Files\Git\bin\git.exe"

& $git init
& $git add .
& $git commit -m "feat: Stellar Level 1 White Belt dApp"
& $git branch -M main

Write-Host ""
Write-Host "Done! Now run:" -ForegroundColor Green
Write-Host '& "C:\Program Files\Git\bin\git.exe" remote add origin https://github.com/YOUR_USERNAME/stellar-white-belt-dapp.git' -ForegroundColor Cyan
Write-Host '& "C:\Program Files\Git\bin\git.exe" push -u origin main' -ForegroundColor Cyan
