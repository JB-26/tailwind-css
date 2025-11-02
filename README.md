# tailwind-css
Learning about tailwind

Using the following video:
https://www.youtube.com/watch?v=6biMWgD6_JY

Currently at:
https://youtu.be/6biMWgD6_JY?t=1788
29:48

# Notes
- `w-full` sets the width of the element to 100%
- `h-10` sets the height of about 2.5rem (or 40px) of height
- `bg` sets the background colour and you can choose the shade of the colour (e.g., `bg-violet-200`)
- `border` can set the border style, width, colour etc (i.e. `border-2 border-violet-600`)
- `rounded-md` can make the corners rounded
- margin and padding can be set using `m-` and `p-` respectively, you can choose the x and y coordinates or the individual direction
- Looking to truly centre an element? Use `flex justify-center items-center`
- You can use square brackets to create custom classes, e.g. `text-[30px]`
- Has a JIT compiler, which is built into tailwind

## The difference between margin and padding
- Margin is an external space, which pushes the element away from others
- Padding is internal spacing, so it adds space inside of an element

# Layout
- Position, defines where an element appears relevant to it's container or viewport
  - Relative
  - Absolute
  - Fixed
  - Sticky
- Flexbox, determines how an element behaves in terms of layout and visibility in the document
- Display block, takes up the full width
- Display inline, behaves like text, doesn't have width or height
- Flex, which enables flexbox
- Grid, enables grid layout
- Remember, everything in CSS are just rectangles
- There is an online game called Flexbox Froggy
- For Grid, there is Grid Garden

# Media Queries
- Tailwind uses mobile first breakpoints (predefined widths)
- By default, it has a `min-width`, it sets styles for a specific screen width
- Remember, Tailwind has a mobile first approach
