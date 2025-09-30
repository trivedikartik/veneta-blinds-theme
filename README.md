Veneta Blinds theme and Product Builder

## Theme setup

1. [Install Themekit](https://shopify.github.io/themekit/)
2. Clone this repository
3. [Create a configuration file](https://shopify.github.io/themekit/commands/#configure) (this file is ignored - do not push it to GitHub)
4. [Watch for changes](https://shopify.github.io/themekit/commands/#watch) by running `theme watch` from the project directory

### :warning: Important

Ensure you're working on a theme that isn't published, i.e. duplicate the published theme and use its theme ID in the configuration file.

## Product Builder setup

1. [Install Node.js](https://nodejs.org/en/)
2. Run `yarn install` from the project directory

## Available Scripts

In the project directory, you can run:

### `yarn start`

Runs the app in the development mode.<br />
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.<br />
You will also see any lint errors in the console.

While in development mode, the app uses stub data (`/src/context/ProductBuilder/stub`). While running within the Shopify store, the app pulls data in through a liquid template, `/snippets/react-data.liquid`.

### `yarn build`

Builds the app for production to the `build` folder.<br />
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.

The bundled files are then output to `/assets`, and the files referencing these bundles, `/snippets/react-scripts.liquid` and `/snippers/react-styles.liquid` are updated to reflect the changing hashes.

### :warning: Important

Built files will need to be pushed to the Shopify store by Themekit. Use `theme watch` to watch for changes, or `theme deploy`.

## State

All data comes from a Shopify product collection. Each collection must have a "Base Product" tag, and must only contain products with the same product type and product subtype. As an example, these are the tag conditions for the "Honeycomb - standard" collection:
* Product tag is equal to Base Product
* Product tag is equal to Product Type: Honeycomb
* Product tag is equal to Product Subtype: Standard

The React app is mounted through the [collection template](https://github.com/SwankyAus/veneta-blinds/blob/master/templates/collection.liquid), and the layout is altered in [theme.liquid](https://github.com/SwankyAus/veneta-blinds/blob/master/layout/theme.liquid) through the following condition `{% if template.name == "collection" and collection.tags contains "Base Product" %}` in order to allow the app to be "full screen".

State is managed by [XState](https://xstate.js.org), and the files that are used by XState are located within [./src/context/ProductBuilder](https://github.com/SwankyAus/veneta-blinds/tree/master/src/context/ProductBuilder).

Constants that tie in with the state can be found in [./src/constants](https://github.com/SwankyAus/veneta-blinds/tree/master/src/constants).

Each customisation option for any product in the product builder has its own state in the XState machine. There is also a compononent for every customisation option found in [./src/components/ProductBuilder/Section](https://github.com/SwankyAus/veneta-blinds/tree/master/src/components/ProductBuilder/Section).

Customisations selected by the user are referenced in the XState machine's [context](https://xstate.js.org/docs/guides/context.html), under the `custom` key.

All data used by the application is stored in XState's context under various keys. Some data is brought in via [initial context](https://github.com/SwankyAus/veneta-blinds/blob/master/src/context/ProductBuilder/machine/initialContext.ts), and some is brought in via fetches to different [APIs](https://github.com/SwankyAus/veneta-blinds/tree/master/src/context/ProductBuilder/api). Anything brought in via initial context comes from data stored on the `window` object, which is set through `script` tags through liquid [snippets](https://github.com/SwankyAus/veneta-blinds/blob/master/snippets/react-data.liquid).

In each component that allows the user to customise their product, we gain access to XState's state and a function to update it through the [useService hook](https://xstate.js.org/docs/packages/xstate-react/#useservice-service), which is provided by XState's React package. When a user has selected a customisation, we use the `send` function, provided by the `useService` hook to send an event to the running service. Events are defined in [./src/context/ProductBuilder/machine/events.ts](https://github.com/SwankyAus/veneta-blinds/blob/master/src/context/ProductBuilder/machine/events.ts), and when triggered, can [transition](https://xstate.js.org/docs/guides/transitions.html) to another state, referenced under the `target` key, and/or trigger [actions](https://xstate.js.org/docs/guides/actions.html), referenced under the `actions` key. Transitions can be conditional, or "guarded" - [guards](https://xstate.js.org/docs/guides/guards.html) are referenced under the `cond` key ("condition"). Actions and guards are defined in [./src/context/ProductBuilder/machine/options.ts](https://github.com/SwankyAus/veneta-blinds/blob/master/src/context/ProductBuilder/machine/options.ts).

There are a number of useful helper files in [./src/helpers](https://github.com/SwankyAus/veneta-blinds/tree/master/src/helpers) that are used throughout the application. [getStates.ts](https://github.com/SwankyAus/veneta-blinds/blob/master/src/helpers/getStates.ts) and [getStatesForProductType.ts](https://github.com/SwankyAus/veneta-blinds/blob/master/src/helpers/getStatesForProductType.ts) are quite important, as they determine which customisation options are available within the application.
