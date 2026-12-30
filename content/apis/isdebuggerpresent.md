---
id: "IsDebuggerPresent"
name: "IsDebuggerPresent"
category: "debug"
description: "Determines whether the calling process is being debugged by a user-mode debugger."
docs: "https://learn.microsoft.com/windows/win32/api/debugapi/nf-debugapi-isdebuggerpresent"
---

## Function prototype

```cpp
BOOL IsDebuggerPresent(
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
    if (IsDebuggerPresent()) {
        std::cout << "A user-mode debugger is present\n";
    } else {
        std::cout << "No user-mode debugger detected by this check\n";
    }
    return 0;
}
```

## Notes and behaviour

This is a narrow diagnostic check, not a comprehensive debugger-detection mechanism. Its result should not be treated as proof of a particular analysis environment.

## Official documentation

[Microsoft Learn — IsDebuggerPresent](https://learn.microsoft.com/windows/win32/api/debugapi/nf-debugapi-isdebuggerpresent)
