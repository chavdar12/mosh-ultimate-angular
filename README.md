# Angular: Beginner to Pro

My solutions for Code with Mosh's "Angular 4: Beginner to Pro" course, rebuilt for today's Angular: one self-contained
Angular 22 app per section (standalone components, signals, built-in control flow, Vitest via `ng test`). The
course's exercises are solved in their section's app, and the seven project sections build one shop, Oshop. Also
includes my implementations of three Ultimate Courses Angular libraries.

| #   | Section                                    | Project                                                                          | Covers                                                                                      |
| --- | ------------------------------------------ | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 001 | Getting Started                            | [Hello-World](001-Getting-Started/Hello-World)                                   | a first component                                                                           |
| 002 | TypeScript and OOP Fundamentals            | [TypeScript](002-TypeScript-And-OOP-Fundamentals)                                | classes, parameter properties, getters/setters; exercise: `LikeComponent`                   |
| 003 | Angular Fundamentals                       | [Authors-App](003-Angular-Fundamentals/Authors-App)                              | components, services, DI; exercise: authors list                                            |
| 004 | Displaying Data and Handling Events        | [Bindings-App](004-Displaying-Data-And-Handling-Events/Bindings-App)             | property/class/style/event/two-way binding, pipes; exercises: favorite star, title-case pipe |
| 005 | Building Re-usable Components              | [Reusable-Components-App](005-Building-Reusable-Components/Reusable-Components-App) | inputs, outputs with event args, content projection; exercise: like button               |
| 006 | Directives                                 | [Directives-App](006-Directives/Directives-App)                                  | `@if` / `@for` / `@switch`, `ngClass`, `ngStyle`, a custom directive; exercise: zippy        |
| 007 | Template-driven Forms                      | [Forms-App](007-Template-Driven-Forms/Forms-App)                                 | `ngModel`, `ngModelGroup`, validation; exercise: new-course form                            |
| 008 | Reactive Forms                             | [Reactive-Forms-App](008-Reactive-Forms/Reactive-Forms-App)                      | `FormBuilder`, custom and async validators, `FormArray`; exercise: change password          |
| 009 | Consuming HTTP Services                    | [Http-App](009-Consuming-HTTP-Services/Http-App)                                 | a reusable `DataService`, error types, optimistic updates; exercise: GitHub followers        |
| 010 | Routing and Navigation                     | [Routing-App](010-Routing-And-Navigation/Routing-App)                            | params, query params, `routerLinkActive`, programmatic navigation; exercise: archives       |
| 011 | Authentication and Authorization           | [Auth-App](011-Authentication-And-Authorization/Auth-App)                        | JWT login against a fake backend, interceptors, auth and admin guards                       |
| 012 | Deployment                                 | [Deployment-App](012-Deployment/Deployment-App)                                  | environments and build configurations                                                       |
| 013 | Building Real-time Apps with Firebase      | [Realtime-App](013-Building-Real-Time-Apps-With-Firebase/Realtime-App)           | a live list with add/update/remove (local Firebase stand-in, see below)                     |
| 014 | Angular Animations                         | [Animations-App](014-Angular-Animations/Animations-App)                          | enter/leave animations (`animate.enter` / `animate.leave`); exercise: animated zippy        |
| 015 | Angular Material                           | [Material-App](015-Angular-Material/Material-App)                                | form fields, select, datepicker, chips, tabs, spinner, tooltip, dialog; tested with harnesses |
| 016 | Redux                                      | [Redux-App](016-Redux/Redux-App)                                                 | actions, reducer, selectors (NgRx); exercise: todo list and dashboard                       |
| 017 | Unit Testing                               | [Unit-Testing-App](017-Unit-Testing/Unit-Testing-App)                            | functions, components, forms, event emitters, spies on services                             |
| 018 | Integration Testing                        | [Integration-Testing-App](018-Integration-Testing/Integration-Testing-App)       | templates, services, router stubs, router links, directives                                 |
| 019–025 | Project                                | [Oshop](019-Project-Oshop/Oshop)                                                 | see below                                                                                    |
| 026 | Ultimate Courses libraries                 | [Libraries](026-Libraries)                                                       | `lite-store`, `ngx-fullscreen`, `ngx-pagevisibility`, packaged with ng-packagr               |

### Oshop (sections 019–025)

| #   | Section                          | Where                                                                                                                            |
| --- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 019 | Set Up                           | [routes](019-Project-Oshop/Oshop/src/app/app.routes.ts), [navbar](019-Project-Oshop/Oshop/src/app/core/navbar.ts)              |
| 020 | Authentication and Authorization | [auth service](019-Project-Oshop/Oshop/src/app/shared/auth.service.ts), [guards](019-Project-Oshop/Oshop/src/app/shared/guards.ts) |
| 021 | Product Management               | [admin](019-Project-Oshop/Oshop/src/app/admin): product list with search, product form with live preview                      |
| 022 | Product Catalog                  | [products](019-Project-Oshop/Oshop/src/app/shopping/products.ts): category filter via query param                             |
| 023 | Shopping Cart                    | [cart service](019-Project-Oshop/Oshop/src/app/shared/shopping-cart.service.ts), [cart page](019-Project-Oshop/Oshop/src/app/shopping/shopping-cart.ts) |
| 024 | Check Out                        | [check out](019-Project-Oshop/Oshop/src/app/shopping/check-out.ts), [orders](019-Project-Oshop/Oshop/src/app/shared/order.service.ts) |
| 025 | Modularization                   | `core` / `shared` / `admin` / `shopping` folders, with `admin` and `shopping` routes lazy-loaded                               |

**Firebase:** sections 013 and 019–025 use Firebase in the course. Without a Firebase project, they use a small local
stand-in with the same shape (path-based reads and writes, kept in `localStorage` and synced live across tabs), and
Oshop's "Sign in with Google" becomes picking a demo account (Customer or Admin). Swapping in AngularFire only changes
the `Db` / `RealtimeDb` and `AuthService` classes.

## Run an app

```bash
cd 019-Project-Oshop/Oshop
npm install
npm start                  # http://localhost:4200
npm test -- --watch=false
npm run build
```
