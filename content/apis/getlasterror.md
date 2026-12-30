---
id: "GetLastError"
name: "GetLastError"
category: "debug"
description: "Retrieves the calling thread last-error code, typically after a documented API failure."
docs: "https://learn.microsoft.com/windows/win32/api/errhandlingapi/nf-errhandlingapi-getlasterror"
---

## Function prototype

```cpp
DWORD GetLastError(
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
    SetLastError(ERROR_ACCESS_DENIED);
    const DWORD error = GetLastError();
    std::cout << "Last-error value: " << error << '\n';
    return 0;
}
```

## Notes and behaviour

Call it immediately after the failing function when the documentation specifies that it sets the last-error code; later calls may overwrite it.

## Official documentation

[Microsoft Learn — GetLastError](https://learn.microsoft.com/windows/win32/api/errhandlingapi/nf-errhandlingapi-getlasterror)
