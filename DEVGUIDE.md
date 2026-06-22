# Development Quick Reference

## Quick Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint

# Preview production build
npm run preview
```

## Project Structure Quick Reference

### Files Location

| What | Where |
|------|-------|
| Page components | `src/pages/` |
| Reusable UI components | `src/components/ui/` |
| API functions | `src/api/` |
| State management | `src/app/store/` |
| Type definitions | `src/types/index.ts` |
| Validation schemas | `src/schemas/index.ts` |
| Constants | `src/constants/index.ts` |
| Utility functions | `src/utils/` |
| Custom hooks | `src/hooks/` |
| Routes | `src/app/router/index.tsx` |

## Common Tasks

### Create a New Page

1. **Create page file:**
   ```bash
   src/pages/my-feature/MyFeaturePage.tsx
   ```

2. **Add to router** in `src/app/router/index.tsx`:
   ```typescript
   import MyFeaturePage from '@pages/my-feature/MyFeaturePage';
   
   // Add to routes array
   {
     path: '/my-feature',
     element: <MyFeaturePage />,
   }
   ```

3. **Add to sidebar** in `src/components/layout/Sidebar.tsx`:
   ```typescript
   {
     name: 'My Feature',
     path: '/my-feature',
     icon: IconName,
     roles: ['admin', 'manager'],
   }
   ```

### Create a New Component

**File:** `src/components/ui/NewComponent.tsx`

```typescript
import { forwardRef } from 'react';

interface NewComponentProps {
  // Define props
}

const NewComponent = forwardRef<HTMLDivElement, NewComponentProps>(
  ({ ...props }, ref) => {
    return (
      <div ref={ref} {...props}>
        {/* Component content */}
      </div>
    );
  }
);

NewComponent.displayName = 'NewComponent';

export default NewComponent;
```

### Add API Endpoint

**File:** `src/api/my-feature.api.ts`

```typescript
import axios from './axios';
import { MyFeatureType } from '@types/index';

const API_URL = '/my-features';

export const myFeatureAPI = {
  getAll: async (params?: any) => {
    const response = await axios.get(API_URL, { params });
    return response.data;
  },

  getById: async (id: string) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  create: async (data: any) => {
    const response = await axios.post(API_URL, data);
    return response.data;
  },

  update: async (id: string, data: any) => {
    const response = await axios.patch(`${API_URL}/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  },
};
```

### Create Custom Hook

**File:** `src/hooks/useMyFeature.ts`

```typescript
import { useMutation, useQuery } from '@tanstack/react-query';
import { myFeatureAPI } from '@api/my-feature.api';
import { QUERY_KEYS } from '@constants/index';
import { useMyFeatureStore } from '@app/store/my-feature.store';

export const useMyFeatures = (params?: any) => {
  return useQuery({
    queryKey: [QUERY_KEYS.MY_FEATURES, params],
    queryFn: () => myFeatureAPI.getAll(params),
  });
};

export const useCreateMyFeature = () => {
  const { setMyFeatures } = useMyFeatureStore();

  return useMutation({
    mutationFn: (data) => myFeatureAPI.create(data),
    onSuccess: () => {
      // Refetch list or update store
    },
  });
};
```

### Add Type Definition

**File:** `src/types/index.ts`

```typescript
export interface MyFeature {
  _id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}
```

### Add Validation Schema

**File:** `src/schemas/index.ts`

```typescript
export const MyFeatureSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  status: z.enum(['active', 'inactive']),
});

export type MyFeatureInput = z.infer<typeof MyFeatureSchema>;
```

## Tailwind CSS Class Reference

### Common Classes

```typescript
// Display & Layout
'flex', 'grid', 'block', 'inline-block', 'hidden'

// Spacing
'p-4' (padding), 'm-2' (margin), 'gap-4' (gap between items)

// Colors
'text-primary-500', 'bg-secondary-100', 'border-red-200'

// Sizes
'w-full', 'h-screen', 'max-w-4xl'

// Typography
'text-lg', 'font-bold', 'text-center'

// Borders & Rounded
'rounded-lg', 'border', 'border-2'

// Hover & State
'hover:bg-primary-100', 'disabled:opacity-50', 'focus:outline-none'

// Responsive
'md:flex-col', 'lg:grid-cols-3', 'sm:p-2'
```

## Form Patterns

### Basic Form

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

const MyForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(MySchema),
  });

  const onSubmit = (data) => {
    // Handle submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input
        label="Name"
        error={errors.name?.message}
        {...register('name')}
      />
      <Button type="submit">Submit</Button>
    </form>
  );
};
```

## React Query Patterns

### Query Data

```typescript
const { data, isLoading, error } = useQuery({
  queryKey: ['items'],
  queryFn: () => api.getItems(),
});
```

### Mutation Data

```typescript
const { mutate, isPending } = useMutation({
  mutationFn: (data) => api.createItem(data),
  onSuccess: () => {
    // Handle success
  },
  onError: (error) => {
    // Handle error
  },
});
```

## Zustand Store Pattern

### Create Store

```typescript
import { create } from 'zustand';

interface MyStore {
  items: Item[];
  setItems: (items: Item[]) => void;
  addItem: (item: Item) => void;
}

export const useMyStore = create<MyStore>((set) => ({
  items: [],
  setItems: (items) => set({ items }),
  addItem: (item) => set(state => ({
    items: [...state.items, item]
  })),
}));
```

### Use Store

```typescript
const { items, addItem } = useMyStore();
```

## Debugging Tips

### 1. Browser DevTools

- Open DevTools: F12
- Check Console for errors
- Check Network tab for API calls
- Use React DevTools extension

### 2. VS Code Debugging

```javascript
// Place breakpoints by clicking line numbers
// VS Code will pause at breakpoints
```

### 3. Console Logging

```typescript
console.log('Data:', data);
console.error('Error:', error);
console.table(arrayOfObjects);
```

### 4. React DevTools

- Check component tree
- Inspect props and state
- View render timeline

## Environment Variables

Create `.env.local`:

```env
VITE_API_URL=http://localhost:3001/api
```

Available in code:

```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Testing Guidelines

### Component Test

```typescript
import { render, screen } from '@testing-library/react';
import MyComponent from './MyComponent';

test('renders component', () => {
  render(<MyComponent />);
  expect(screen.getByText(/my component/i)).toBeInTheDocument();
});
```

## Performance Tips

1. **Code Splitting**: Use `lazy()` for route components
2. **Memoization**: Use `memo()` for expensive components
3. **Query Optimization**: Use proper dependencies and refetch policies
4. **Image Optimization**: Optimize images before committing
5. **Bundle Analysis**: Run build and check dist size

## Common Issues & Solutions

### Issue: Port Already in Use
```bash
npm run dev -- --port 3000
```

### Issue: Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Issue: TypeScript Errors
```bash
npm run build
```

### Issue: Hot Reload Not Working
Restart dev server: `npm run dev`

## Useful Resources

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [TanStack Query](https://tanstack.com/query)
- [Zustand](https://github.com/pmndrs/zustand)
- [React Hook Form](https://react-hook-form.com)

---

**Happy coding! 🚀**
