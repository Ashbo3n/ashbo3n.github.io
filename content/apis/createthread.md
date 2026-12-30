---
id: "CreateThread"
name: "CreateThread"
category: "thread"
description: "Creates a thread to execute within the virtual address space of the calling process."
docs: "https://learn.microsoft.com/windows/win32/api/processthreadsapi/nf-processthreadsapi-createthread"
---

## Function prototype

```cpp
HANDLE CreateThread(
    LPSECURITY_ATTRIBUTES lpThreadAttributes,
    SIZE_T dwStackSize,
    LPTHREAD_START_ROUTINE lpStartAddress,
    LPVOID lpParameter,
    DWORD dwCreationFlags,
    LPDWORD lpThreadId
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `LPSECURITY_ATTRIBUTES` | `lpThreadAttributes` | Optional security attributes controlling the thread object and handle inheritance. |
| `SIZE_T` | `dwStackSize` | Initial stack size for the new thread, in bytes. |
| `LPTHREAD_START_ROUTINE` | `lpStartAddress` | Address of the thread start routine. |
| `LPVOID` | `lpParameter` | Single application-defined value passed to the thread start routine. |
| `DWORD` | `dwCreationFlags` | Flags controlling initial thread creation state and related behaviour. |
| `LPDWORD` | `lpThreadId` | Optional output pointer receiving the new thread identifier. |

## Structures and related types

LPSECURITY_ATTRIBUTES points to a SECURITY_ATTRIBUTES structure when non-NULL. The start routine is an LPTHREAD_START_ROUTINE callback with the WINAPI calling convention. The callback parameter is application-defined.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

DWORD WINAPI Worker(LPVOID parameter) {
    return *static_cast<DWORD*>(parameter);
}

int main() {
    DWORD value = 42;
    HANDLE thread = CreateThread(nullptr, 0, Worker,
        &value, 0, nullptr);
    if (!thread) {
        std::cerr << "CreateThread failed: " << GetLastError() << '\n';
        return 1;
    }

    WaitForSingleObject(thread, INFINITE);
    DWORD exitCode = 0;
    GetExitCodeThread(thread, &exitCode);
    std::cout << "Worker returned: " << exitCode << '\n';
    CloseHandle(thread);
    return 0;
}
```

## Notes and behaviour

The returned handle refers to the new thread object. Close the handle after it is no longer needed; consider the CRT _beginthreadex requirements for C/C++ runtime use.

## Official documentation

[Microsoft Learn — CreateThread](https://learn.microsoft.com/windows/win32/api/processthreadsapi/nf-processthreadsapi-createthread)
