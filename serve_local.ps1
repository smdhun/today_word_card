# 로컬 미리보기 서버를 프로젝트 루트에서만 켭니다.
# 비유: 가게 문을 열기 전에, 같은 번호로 열려 있던 엉뚱한 가게를 먼저 닫습니다.
$ErrorActionPreference = "Stop"
$project_root = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 8765

Set-Location -LiteralPath $project_root

if (-not (Test-Path -LiteralPath (Join-Path $project_root "index.html"))) {
  Write-Host "index.html 이 없습니다. 프로젝트 폴더에서 실행해 주세요."
  Write-Host "현재 위치: $project_root"
  exit 1
}

# 8765 포트를 쓰는 기존 서버를 모두 종료합니다.
$listeners = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
if ($listeners) {
  $listener_pids = $listeners | Select-Object -ExpandProperty OwningProcess -Unique
  foreach ($proc_id in $listener_pids) {
    if ($proc_id -and $proc_id -gt 0) {
      Write-Host "기존 서버 종료: PID $proc_id"
      Stop-Process -Id $proc_id -Force -ErrorAction SilentlyContinue
    }
  }
  Start-Sleep -Seconds 1
}

Write-Host "서버 시작: http://127.0.0.1:$port/index.html"
Write-Host "루트 폴더: $project_root"
Write-Host "종료하려면 Ctrl+C 를 누르세요."

# 브라우저가 바로 프로젝트 파일을 받도록 루트에서만 서버를 켭니다.
python -m http.server $port --bind 127.0.0.1
