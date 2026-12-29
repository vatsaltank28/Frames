# Design system
**Idea:** the three overlapping frames of the Frames logo are the windows the camera flies through. They open the site, cut between film shots, and close the homepage film down to the logo.

- **Direction:** "name as monument", dealt by the tasteskill library (seed 482156847), with Frames' own colours.
- **Colours**, taken from the lot's painted walls and the logo: charcoal `#15171b`, off-white `#f4f5f3`, pale `#eceeec`, orange `#ff6b1a` (actions), blue `#1673b8` (contact, Ladakh). Logo red, blue and green appear only in the three frames.
- **Type:** TikTok Sans, one variable family, self-hosted. Headlines weight 800, stretched to 150%, capitals. Body 17 to 19px.
- **Shape:** square corners, flat colour, no shadows, no outlines. The only gradients are dark scrims under text on photographs.
- **Buttons:** one shape; orange, dark on coloured fields. They lean slightly towards the mouse.
- **Tokens** are at the top of `src/style.css`.

## Motion
| Where | What |
|---|---|
| Opening | Logo frames draw and fly past, under a second, once per visit, skippable |
| Home, film | Scrolling closes the page to three frames that become the logo |
| Home, flight | Scrolling flies the camera through the lot; place buttons jump to a stop |
| Home, shows | Sideways gallery pinned on desktop, swiped on phones; clips play when centred |
| Everywhere | Masked headline reveals, picture wipes, parallax, page-change wipe in the logo colours |
| Studios | Floor drawn to scale in 3D; drag it or use the arrow keys |

With "reduce motion" on, none of this runs: pages are still, and films play only on request.
