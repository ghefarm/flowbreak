; Picked up automatically by electron-builder's NSIS target.

; Remove the autostart entry that electron/autostart.ts writes via
; app.setLoginItemSettings (value name "FlowBreak"). Skipped during updates —
; the new version re-registers it on its next start anyway.
!macro customUnInstall
  ${ifNot} ${isUpdated}
    DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "FlowBreak"
  ${endIf}
!macroend
