---
id: "OpenProcess"
name: "OpenProcess"
category: "process"
description: "Opens an existing local process object and returns a handle with the requested access rights."
docs: "https://learn.microsoft.com/windows/win32/api/processthreadsapi/nf-processthreadsapi-openprocess"
---

## Function prototype

```cpp
HANDLE OpenProcess(
    DWORD dwDesiredAccess,
    BOOL bInheritHandle,
    DWORD dwProcessId
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `DWORD` | `dwDesiredAccess` | Access mask describing the process operations requested by the caller. |
| `BOOL` | `bInheritHandle` | Specifies whether child processes created by the caller can inherit the returned handle. |
| `DWORD` | `dwProcessId` | Identifier of the process to open. |

## Structures and related types

This prototype does not expose a dedicated application-defined structure parameter. Its handles, pointer types, flags and callback types are still part of the API contract. Verify required access rights, pointer validity, buffer sizing and object lifetime against the Microsoft documentation.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    DWORD processId = GetCurrentProcessId();
    HANDLE process = OpenProcess(
        PROCESS_QUERY_LIMITED_INFORMATION,
        FALSE,
        processId
    );

    if (process == nullptr) {
        std::cerr << "OpenProcess failed: " << GetLastError() << '\n';
        return 1;
    }

    std::cout << "Process handle acquired\n";
    CloseHandle(process);
    return 0;
}
```

## Notes and behaviour

The requested access mask is checked against the process security descriptor. A valid handle must be closed with CloseHandle when it is no longer needed.

## Official documentation

[Microsoft Learn — OpenProcess](https://learn.microsoft.com/windows/win32/api/processthreadsapi/nf-processthreadsapi-openprocess)
