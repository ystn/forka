# LeMarket.io Frontend

## Overview

This is the frontend codebase for LeMarket.io, a marketplace platform. The project is built using modern web technologies and follows best practices for scalability and maintainability.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- Shadcn UI
- Lucide Icons
- Redux

## Project Structure

- `src/components`: Contains all the React components used in the application.
- `src/app`: Main application files including pages and layouts.
- `public`: Static assets like images and fonts.
- `src/features`: Feature-specific code and modules.

every feature should have its own directory within `src/features`, following the structure:

```src/features/feature-name/
  ├── components/
  ├── pages/
  ├── layouts/
  ├── api/
  ├── hooks/
  ├── services/
  ├── types/
  ├── utils/
  └── slices/
```

A page should be created for each feature within the `pages` directory of that feature.

A page file under `src/app` should contain only the necessary imports and should delegate the rendering to the corresponding page component in the feature directory.

## Instructions

- When suggesting code, ensure it is relevant to the current context and does not include any deleted code.
- Avoid suggesting code that has been commented out or marked to be ignored.
- Focus on enhancing the existing functionality and improving code quality.
- Ensure that any new code adheres to the project's coding standards and conventions.
- Provide explanations for any complex code snippets to aid understanding.
- Test any new code to ensure it works as intended and does not introduce new issues.
- Maintain clear and concise documentation for any new features or changes made.
- Don't install packages by yourself. Instead, suggest the necessary packages to be installed.
- Don't add shadcn components by yourself. Instead, suggest the necessary components to be added.
- Split different sections into multiple components.
- For tables use Data Table from shadcn.
- Use components from shadcn wherever possible.
- Don't create files in `/components/ui` directory. Instead, suggest the necessary components to be added.
