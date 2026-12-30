---
id: "GetCurrentProcessId"
name: "GetCurrentProcessId"
category: "process"
description: "Retrieves the process identifier of the calling process."
docs: "https://learn.microsoft.com/windows/win32/api/processthreadsapi/nf-processthreadsapi-getcurrentprocessid"
---

## Function prototype

```cpp
DWORD GetCurrentProcessId(
    void
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| — | — | This function takes no explicit arguments. |

## Structures and related types

This prototype does not expose a dedicated application-defined structure parameter. Its handles, pointer types, flags and callback types are still part of the API contract. Verify required access rights, pointer validity, buffer sizing and object lifetime against the Microsoft documentation.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    const DWORD processId = GetCurrentProcessId();
    std::cout << "Current PID: " << processId << '\n';
    return 0;
}
```

## Notes and behaviour

Returns the caller process identifier. No handle is created by this function.

## Official documentation

[Microsoft Learn — GetCurrentProcessId](https://learn.microsoft.com/windows/win32/api/processthreadsapi/nf-processthreadsapi-getcurrentprocessid)
