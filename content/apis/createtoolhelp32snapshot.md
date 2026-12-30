---
id: "CreateToolhelp32Snapshot"
name: "CreateToolhelp32Snapshot"
category: "process"
description: "Takes a snapshot of specified processes, heaps, modules or threads used by the system."
docs: "https://learn.microsoft.com/windows/win32/api/tlhelp32/nf-tlhelp32-createtoolhelp32snapshot"
---

## Function prototype

```cpp
HANDLE CreateToolhelp32Snapshot(
    DWORD dwFlags,
    DWORD th32ProcessID
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `DWORD` | `dwFlags` | Flags selecting which system objects are included in the snapshot. |
| `DWORD` | `th32ProcessID` | Process identifier used when the selected snapshot flags require one. |

## Structures and related types

The returned snapshot is an opaque handle, not a caller-defined structure. Process enumeration uses PROCESSENTRY32W with Process32FirstW/Process32NextW; initialise its dwSize field to sizeof(PROCESSENTRY32W).

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <TlHelp32.h>
#include <iostream>

int main() {
    HANDLE snapshot = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
    if (snapshot == INVALID_HANDLE_VALUE) {
        std::cerr << "Snapshot failed: " << GetLastError() << '\n';
        return 1;
    }

    PROCESSENTRY32W entry{};
    entry.dwSize = sizeof(entry);
    if (Process32FirstW(snapshot, &entry)) {
        std::wcout << entry.szExeFile << L" / " << entry.th32ProcessID << L'\n';
    }
    CloseHandle(snapshot);
    return 0;
}
```

## Notes and behaviour

Use the appropriate snapshot flags and close the returned snapshot handle. Module snapshots can have special architecture and retry considerations.

## Official documentation

[Microsoft Learn — CreateToolhelp32Snapshot](https://learn.microsoft.com/windows/win32/api/tlhelp32/nf-tlhelp32-createtoolhelp32snapshot)
