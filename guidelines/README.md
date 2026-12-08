# dotm4x/ui Design Guidelines

dotm4x/ui is an interface system that each product dresses in its own theme. It is built for people who use software daily and want it to be clear and responsive. These guidelines describe how dotm4x/ui interfaces behave, and what every theme must keep. They describe design intent, not any particular implementation, and they apply to every platform dotm4x/ui supports.

How an interface looks, meaning its colors, typeface, corners, density, depth, and the character of its motion, belongs to a [theme](./foundations/themes.md). [The dotm4x/ui theme](./foundations/dotm4x.md) is the default one.

## How the guidelines are organized

The guidelines form five layers. Each layer rests on the one above it.

- [Principles](./principles/README.md) are the values behind every decision.
- [Foundations](./foundations/README.md) define the shared visual, spatial, typeface, motion, and accessibility rules.
- [Patterns](./patterns/README.md) describe reusable interaction behaviors, such as selection, the moving highlight, dragging, and popups.
- [Components](./components/README.md) are the fundamental, reusable interaction primitives. Finished widgets are compositions of these primitives, patterns, and foundations.
- [Content](./content/README.md) defines the voice and writing rules for everything the interface says.

## How the layers relate

A principle decides what a rule is for. A foundation states the rule. A pattern applies rules to a recurring interaction. A component primitive defines a reusable behavioral contract and relies on patterns and foundations for everything it shares with other primitives. Content decides what the interface says.

When a document repeats a rule owned by another document, remove the repetition and link to the owner. When a decision conflicts with a principle, the principle wins, and the decision should be revised or documented as an exception with its reason.

## Using these guidelines

Use them when you design a new component, add a state, change motion, or review an interface. Start with the principles. Then check the foundations and patterns that apply. Describe a new component as a composition of primitives where possible. If a new behavior does not fit an existing primitive or pattern, document the reason before inventing one.

The guidelines do not define code, styling, or framework APIs. A rule remains valid if the implementation changes.
