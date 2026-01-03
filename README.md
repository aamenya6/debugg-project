# Created a sample React App called Debugg-Project

- The app contains components with state and props.

## Included a small bug in HomeScreen.js to debug

## Inspecting the Component Tree using React DevTools

- Inside Components:
  <App>
  └─ <HomeScreen>
  └─ <PriceCard>

## Debugging Using Edge React DevTools

- Inspected State by selecting the <HomeScreen>, looking under Hooks, and confirming price: 0

- Edited the State Live and realised that the UI doesn't update. The bug isn't rendering, but data flows.

## Identified the Issue: Missing props passed to child component

- Parent component state existed
- Child component props were undefined
- UI didn’t reflect state changes

## Applied Fix

- I updated HomeScreen.js with <PriceCard price={price} />

## Verified the Fix by re-inspecting <PriceCard> and the UI updates instantly!

## Summary

-I installed the React Developer Tools in my Microsoft Edge browser. i used the Components tab to inspect the component tree, state values, and props, which helped identify a missing prop causing the UI not to update correctly.

## License

Copyright <2025> <Abel Nyarunda>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
