# Study Assistant - AI-Powered Learning Platform

A beautiful, modern study application built with Next.js, React, and Tailwind CSS. Master any subject with interactive flashcards, quizzes, and comprehensive learning analytics.

## Features

### 📚 Flashcards
- Interactive flashcard system with flip animations
- Multiple decks for different subjects
- Difficulty tracking (Easy, Medium, Hard)
- Persistent progress tracking
- Keyboard shortcuts support
- Real-time statistics

### 🎯 Quiz Mode
- Multiple-choice question format
- Instant feedback with explanations
- Score calculation and performance metrics
- Time tracking for each question
- Result history and analytics
- Review completed quizzes

### ❌ Mistake Tracking
- Automatic mistake logging
- Side-by-side comparison of user vs correct answers
- Difficulty-based sorting
- Learn from past mistakes
- Categorized error analysis

### 📊 Dashboard & Analytics
- Real-time study statistics
- Accuracy metrics and trends
- Study streak tracking
- Total time spent learning
- Deck performance overview
- Last studied date tracking

### ⚙️ Settings
- Dark/Light mode toggle
- Notification preferences
- Sound effects control
- Data export functionality
- Privacy controls
- App information

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **State Management**: React hooks + localStorage
- **TypeScript**: Full type safety
- **Design Pattern**: Component-based architecture

## Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open http://localhost:3000
```

### Build for Production

```bash
pnpm build
pnpm start
```

## Project Structure

```
/app
  /flashcards          # Flashcard page
  /quiz                # Quiz page
  /mistakes            # Mistakes review page
  /settings            # Settings page
  layout.tsx           # Root layout
  page.tsx             # Dashboard home
  globals.css          # Global styles & theme

/components
  /pages               # Page-specific components
    dashboard.tsx
    flashcards-content.tsx
    quiz-content.tsx
    mistakes-content.tsx
    settings-content.tsx
  
  # Feature components
  app-wrapper.tsx      # App shell with sidebar
  sidebar.tsx          # Navigation sidebar
  deck-card.tsx        # Deck preview card
  flashcard-viewer.tsx # Flashcard UI
  quiz-viewer.tsx      # Quiz interface
  quiz-results.tsx     # Quiz completion screen

/lib
  types.ts             # TypeScript interfaces
  mock-data.ts         # Sample data
  storage.ts           # localStorage utilities
  utils.ts             # Helper functions
```

## Data Model

### Flashcard
```typescript
interface Flashcard {
  id: string;
  question: string;
  answer: string;
  deck: string;
  difficulty: 'easy' | 'medium' | 'hard';
  correctCount: number;
  incorrectCount: number;
  lastReviewed?: Date;
}
```

### Deck
```typescript
interface Deck {
  id: string;
  name: string;
  description: string;
  cardCount: number;
  color: string;
  createdAt: Date;
  updatedAt: Date;
}
```

## Key Features

### Glassmorphism Design
- Modern frosted glass effect on cards
- Subtle backdrop blur for depth
- Elegant border styling with transparency
- Smooth transitions and hover effects

### Dark Mode
- Automatic system preference detection
- Manual toggle in sidebar
- Persistent preference storage
- Optimized contrast ratios for accessibility

### Color System
- Purple to blue gradient theme
- Consistent accent colors
- Status indicators (green: correct, red: incorrect)
- Semantic color usage throughout

### Responsive Design
- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly controls
- Flexible grid layouts

## localStorage Schema

The app persists data locally with these keys:

```javascript
'study-decks'           // Array of Deck objects
'study-flashcards'      // Array of Flashcard objects
'study-quiz-results'    // Array of QuizResult objects
'study-mistake-logs'    // Array of MistakeLog objects
'study-stats'           // StudyStats object
'study-dark-mode'       // Boolean preference
```

## Future Enhancements

### Planned Features
- 🤖 AI-powered content generation
- 📱 Mobile app (React Native)
- ☁️ Cloud synchronization
- 👥 Collaborative study decks
- 🎮 Gamification (achievements, leaderboards)
- 📈 Advanced analytics dashboard
- 🔄 Spaced repetition algorithm
- 🎨 Custom deck themes
- 📥 Import/Export functionality
- 🌍 Multi-language support

### LLM Integration Opportunities
The architecture is ready for:
- Automatic question generation from text
- Personalized learning recommendations
- Adaptive difficulty adjustment
- Content summarization
- AI-powered explanations
- Smart mistake analysis

## Customization

### Adding New Decks
Edit `/lib/mock-data.ts` and add to `mockDecks` array:

```typescript
{
  id: 'deck-custom',
  name: 'Your Subject',
  description: 'Description',
  cardCount: 10,
  color: 'from-pink-500 to-rose-500',
  createdAt: new Date(),
  updatedAt: new Date(),
}
```

### Changing Colors
Update theme variables in `/app/globals.css`:

```css
--accent-purple: oklch(0.65 0.16 280);
--accent-blue: oklch(0.6 0.18 254);
```

### Modifying Layouts
Each page component in `/components/pages/` can be customized independently while maintaining the app shell.

## Performance Optimizations

- ✅ Code splitting with Next.js
- ✅ Image optimization with next/image
- ✅ CSS-in-JS with Tailwind
- ✅ Component-level code splitting
- ✅ Efficient re-rendering with React hooks
- ✅ Lazy loaded routes

## Accessibility

- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly
- Focus management

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues or questions, please open an issue on the project repository.

---

**Built with ❤️ using v0**
