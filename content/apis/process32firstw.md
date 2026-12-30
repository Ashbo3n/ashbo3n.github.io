---
id: "Process32FirstW"
name: "Process32FirstW"
category: "process"
description: "Retrieves information about the first process in a system snapshot."
docs: "https://learn.microsoft.com/windows/win32/api/tlhelp32/nf-tlhelp32-process32firstw"
---

## Function prototype

```cpp
BOOL Process32FirstW(
    HANDLE hSnapshot,
    LPPROCESSENTRY32W lppe
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `HANDLE` | `hSnapshot` | Handle to a snapshot returned by CreateToolhelp32Snapshot. |
| `LPPROCESSENTRY32W` | `lppe` | Pointer to a PROCESSENTRY32W structure; set its dwSize member before the call. |

## Structures and related types

The output buffer is a PROCESSENTRY32W structure. Set dwSize to sizeof(PROCESSENTRY32W) before calling. The structure returns fields such as th32ProcessID, th32ParentProcessID, cntThreads and szExeFile.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <TlHelp32.h>
#include <iostream>

int main() {
    HANDLE snapshot = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
    if (snapshot == INVALID_HANDLE_VALUE) return 1;

    PROCESSENTRY32W entry{};
    entry.dwSize = sizeof(entry);
    if (Process32FirstW(snapshot, &entry)) {
        std::wcout << entry.szExeFile << L" / " << entry.th32ProcessID << L'\n';
    } else {
        std::cerr << "Process32FirstW failed: " << GetLastError() << '\n';
    }
    CloseHandle(snapshot);
    return 0;
}
```

## Notes and behaviour

Set PROCESSENTRY32W.dwSize to sizeof(PROCESSENTRY32W) before calling. Continue enumeration with Process32NextW.

## Official documentation

[Microsoft Learn — Process32FirstW](https://learn.microsoft.com/windows/win32/api/tlhelp32/nf-tlhelp32-process32firstw)
