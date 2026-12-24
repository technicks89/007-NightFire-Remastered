@echo off
setlocal
rem Builds each game's launcher service (<short>LauncherService.exe: sdk\launcher's builder driven over stdin/stdout,
rem with that game's games\<folder>\launcher\game.json) into out\launcher-svc*, where npm takes them.
cd /d "%~dp0\..\.."
set "VSWHERE=%ProgramFiles(x86)%\Microsoft Visual Studio\Installer\vswhere.exe"
for /f "usebackq tokens=*" %%i in (`"%VSWHERE%" -latest -products * -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 -property installationPath`) do set "VSDIR=%%i"
if not defined VSDIR (
    echo Visual Studio with the C++ workload was not found: run build.bat once, it sets it up.
    exit /b 1
)
call "%VSDIR%\Common7\Tools\VsDevCmd.bat" -arch=amd64 -host_arch=amd64 >nul
set "VSCMAKE=%VSDIR%\Common7\IDE\CommonExtensions\Microsoft\CMake"
set "PATH=%VSCMAKE%\CMake\bin;%VSCMAKE%\Ninja;%VSDIR%\VC\Tools\Llvm\x64\bin;%ProgramFiles%\LLVM\bin;%PATH%"
call :service launcher-svc nightfire || exit /b 1
call :service launcher-svc-auf agentunderfire || exit /b 1
call :service launcher-svc-eon everything-or-nothing || exit /b 1
exit /b 0

rem out folder, game folder
:service
cmake -S sdk\launcher -B out\%1 -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_C_COMPILER=clang -DCMAKE_CXX_COMPILER=clang++ -DLAUNCHER_GAME="%CD%\games\%2\launcher" || exit /b 1
cmake --build out\%1 --target launcher_service || exit /b 1
echo BUILD OK: out\%1
exit /b 0
