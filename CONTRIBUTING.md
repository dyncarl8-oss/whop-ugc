# 🤝 Contributing Guide

Thank you for your interest in improving the UGC Ad Generator!

## Development Setup

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/ugc-ad-generator.git`
3. Install dependencies: `npm install`
4. Copy `.env` and add your API keys
5. Seed database: `npm run seed`
6. Start development: `npm run dev`

## Project Structure

```
ugc-ad-generator/
├── server/              # Backend (Express.js)
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API endpoints
│   ├── services/       # External API integrations
│   ├── middleware/     # Auth & other middleware
│   └── index.js        # Server entry point
├── src/                # Frontend (React)
│   ├── components/     # Reusable components
│   ├── pages/          # Page components
│   ├── services/       # API client
│   └── main.jsx        # React entry point
└── docs/               # Documentation
```

## Code Style

### JavaScript/JSX
- Use ES6+ features
- 2 spaces for indentation
- Single quotes for strings
- Semicolons required
- Meaningful variable names
- Comments for complex logic

### CSS
- Use CSS variables for colors
- Mobile-first approach
- BEM naming convention preferred
- Keep styles scoped to components

### React
- Functional components with hooks
- PropTypes or TypeScript for type checking
- Extract reusable logic into custom hooks
- Keep components small and focused

## Making Changes

### Adding a New Feature

1. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Backend changes** (if needed)
   - Add model in `server/models/`
   - Add routes in `server/routes/`
   - Add service in `server/services/`
   - Update API_DOCS.md

3. **Frontend changes**
   - Add component in `src/components/`
   - Add page in `src/pages/`
   - Update navigation if needed

4. **Test your changes**
   - Test all affected functionality
   - Check console for errors
   - Test on different screen sizes

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

6. **Push and create PR**
   ```bash
   git push origin feature/your-feature-name
   ```

### Fixing a Bug

1. Create a branch: `fix/bug-description`
2. Make the fix
3. Test thoroughly
4. Commit: `fix: description of the fix`
5. Push and create PR

## Commit Message Convention

Use conventional commits:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting)
- `refactor:` Code refactoring
- `test:` Adding tests
- `chore:` Maintenance tasks

Examples:
```
feat: add custom avatar upload
fix: video polling timeout issue
docs: update API documentation
style: format code with prettier
refactor: simplify script generation logic
```

## Testing

### Manual Testing Checklist

- [ ] Authentication works
- [ ] Product detection fetches data
- [ ] Scripts generate successfully
- [ ] Video generation completes
- [ ] Download works
- [ ] UI is responsive
- [ ] No console errors
- [ ] All pages load correctly

### API Testing

Use tools like Postman or curl:

```bash
# Test authentication
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"

# Test product fetch
curl -X GET http://localhost:3000/api/ugc/products \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Areas for Contribution

### High Priority

1. **Error Handling**
   - Better error messages
   - Retry mechanisms
   - Offline handling

2. **Testing**
   - Unit tests for services
   - Integration tests for API
   - E2E tests for frontend

3. **Performance**
   - Optimize video polling
   - Add caching layer
   - Lazy load components

### Medium Priority

4. **Features**
   - Script editing capability
   - Custom avatar upload
   - Video caption overlays
   - Batch video generation

5. **UX Improvements**
   - Better loading states
   - More informative error pages
   - Keyboard shortcuts
   - Dark mode

6. **Admin Features**
   - Usage analytics
   - User management
   - API rate limiting
   - Webhook support

### Low Priority

7. **Documentation**
   - Video tutorials
   - API examples in more languages
   - Deployment guides
   - Architecture diagrams

8. **Developer Experience**
   - TypeScript migration
   - Better logging
   - Development tools
   - Code generators

## Code Review Guidelines

When reviewing PRs, check:

- [ ] Code follows style guide
- [ ] Changes are well-tested
- [ ] Documentation is updated
- [ ] No console.log() left in code
- [ ] No hardcoded values
- [ ] Environment variables used properly
- [ ] Error handling is present
- [ ] Code is performant
- [ ] UI is responsive (for frontend)
- [ ] API docs updated (for backend)

## Adding a New Service Integration

Example: Adding a new AI service

1. **Create service file**
   ```javascript
   // server/services/newAiService.js
   import axios from 'axios';

   export const newAiService = {
     async doSomething(input) {
       try {
         const response = await axios.post(
           'https://api.newai.com/endpoint',
           { data: input },
           {
             headers: {
               'Authorization': `Bearer ${process.env.NEW_AI_API_KEY}`
             }
           }
         );
         return response.data;
       } catch (error) {
         console.error('NewAI error:', error);
         throw error;
       }
     }
   };
   ```

2. **Update .env**
   ```env
   NEW_AI_API_KEY=your_key_here
   ```

3. **Use in routes**
   ```javascript
   import { newAiService } from '../services/newAiService.js';

   router.post('/new-feature', async (req, res) => {
     try {
       const result = await newAiService.doSomething(req.body.input);
       res.json({ result });
     } catch (error) {
       res.status(500).json({ error: error.message });
     }
   });
   ```

4. **Update documentation**
   - Add to SETUP_GUIDE.md
   - Add to API_DOCS.md
   - Update README.md

## Adding a New Frontend Page

1. **Create page component**
   ```jsx
   // src/pages/NewPage.jsx
   import React, { useState, useEffect } from 'react';
   import { api } from '../services/api';
   import './NewPage.css';

   function NewPage() {
     const [data, setData] = useState([]);
     const [loading, setLoading] = useState(true);

     useEffect(() => {
       loadData();
     }, []);

     const loadData = async () => {
       try {
         const response = await api.get('/endpoint');
         setData(response.data);
       } catch (error) {
         console.error('Error:', error);
       } finally {
         setLoading(false);
       }
     };

     if (loading) {
       return <div className="loading"><div className="spinner"></div></div>;
     }

     return (
       <div className="new-page">
         <h1>New Page</h1>
         {/* Your content */}
       </div>
     );
   }

   export default NewPage;
   ```

2. **Create stylesheet**
   ```css
   /* src/pages/NewPage.css */
   .new-page {
     max-width: 1200px;
     margin: 0 auto;
   }
   ```

3. **Add to navigation**
   ```jsx
   // src/components/Navbar.jsx
   const menuItems = [
     // ... existing items
     { id: 'newpage', label: 'New Page', icon: '🆕' }
   ];
   ```

4. **Add to App.jsx**
   ```jsx
   import NewPage from './pages/NewPage';

   // In render:
   {currentPage === 'newpage' && <NewPage />}
   ```

## Database Schema Changes

When modifying schemas:

1. Update the model file
2. Test with sample data
3. Update seed scripts if needed
4. Document in ARCHITECTURE.md
5. Consider migration script for production

## Environment Variables

When adding new env vars:

1. Add to `.env`
2. Add to `.env.example`
3. Document in SETUP_GUIDE.md
4. Use in code: `process.env.VAR_NAME`
5. Add validation on startup

## Pull Request Process

1. **Update documentation**
   - README if features changed
   - API_DOCS if endpoints changed
   - ARCHITECTURE if structure changed

2. **Self-review**
   - Read your own code
   - Check for commented code
   - Remove debug statements
   - Test all functionality

3. **Write a good PR description**
   ```markdown
   ## What
   Brief description of changes

   ## Why
   Reason for changes

   ## How
   Technical approach

   ## Testing
   How you tested

   ## Screenshots
   (if UI changes)
   ```

4. **Link related issues**
   - Reference issues: `Fixes #123`
   - Link to discussions

5. **Wait for review**
   - Address feedback promptly
   - Ask questions if unclear
   - Make requested changes

## Questions?

- Open an issue for clarification
- Tag maintainers in discussions
- Check existing issues first

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Provide constructive feedback
- Focus on the code, not the person
- Assume good intentions

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).

---

Thank you for contributing! 🎉

