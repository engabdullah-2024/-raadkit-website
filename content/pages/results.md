# The first bug was in a one-field form

One box for a name and one Save button. On 23 December 2026, RaadKit's first full run on Windows found it saving the same name twice.

## Same four tests, before and after

The numbers are saved names. Every test ran three times and gave the same answer each time.

| What went wrong | Saved before | Saved after |
| --- | --- | --- |
| The reply was lost | 2 | 1 |
| The request was lost | 1 | 1 |
| Someone double-clicked | 1 | 1 |
| They reloaded and tried again | 2 | 1 |

## What this shows

The form already turned its button off while saving. That stopped double clicks and nothing else. Without the lost-reply test, it would have looked finished.

The fix was small: one key per save, kept in the browser until the save succeeds, and checked by the server.

## What it doesn't show

This is one small app. It says nothing about how often RaadKit finds bugs in larger ones.

The new form still has a gap: close the tab after an error, save again in a new tab, and the name can be stored twice.
