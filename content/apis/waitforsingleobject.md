---
id: "WaitForSingleObject"
name: "WaitForSingleObject"
category: "thread"
description: "Waits until the specified object is signaled or the timeout interval elapses."
docs: "https://learn.microsoft.com/windows/win32/api/synchapi/nf-synchapi-waitforsingleobject"
---

## Function prototype

```cpp
DWORD WaitForSingleObject(
    HANDLE hHandle,
    DWORD dwMilliseconds
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `HANDLE` | `hHandle` | Handle to the object on which the caller waits. |
| `DWORD` | `dwMilliseconds` | Timeout interval in milliseconds; INFINITE requests an indefinite wait. |

## Structures and related types

This prototype does not expose a dedicated application-defined structure parameter. Its handles, pointer types, flags and callback types are still part of the API contract. Verify required access rights, pointer validity, buffer sizing and object lifetime against the Microsoft documentation.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

DWORD WINAPI Worker(LPVOID) {
    Sleep(250);
    return 0;
}

int main() {
    HANDLE thread = CreateThread(nullptr, 0, Worker, nullptr, 0, nullptr);
    if (!thread) return 1;

    const DWORD result = WaitForSingleObject(thread, 1000);
    if (result == WAIT_OBJECT_0) {
        std::cout << "Thread finished\n";
    } else if (result == WAIT_TIMEOUT) {
        std::cout << "Wait timed out\n";
    } else {
        std::cerr << "Wait failed: " << GetLastError() << '\n';
    }
    CloseHandle(thread);
    return 0;
}
```

## Notes and behaviour

Check for WAIT_OBJECT_0, WAIT_TIMEOUT and WAIT_FAILED. The meaning of a signaled object depends on its object type.

## Official documentation

[Microsoft Learn — WaitForSingleObject](https://learn.microsoft.com/windows/win32/api/synchapi/nf-synchapi-waitforsingleobject)
