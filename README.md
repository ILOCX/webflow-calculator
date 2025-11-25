# Calculator for Webflow Cloud

A fully functional calculator application built with Next.js, designed to be deployed on Webflow Cloud. This project demonstrates server-side calculations using Next.js API routes with edge runtime for optimal performance.

## Features

- **Basic Operations**: Addition, subtraction, multiplication, division
- **Advanced Functions**: Square root, percentage calculations
- **Server-Side Processing**: All calculations performed via Next.js API routes
- **Edge Runtime**: Fast response times using Vercel Edge Runtime
- **Responsive Design**: Works on desktop and mobile devices
- **Webflow Integration**: Can be embedded directly into Webflow pages

## Project Structure

```
.
├── app/
│   ├── api/
│   │   └── calculate/
│   │       └── route.ts          # API endpoint for calculations
│   ├── page.tsx                   # Main calculator component
│   ├── layout.tsx                 # Root layout
│   └── calculator.css             # Styles
├── public/
│   ├── webflow-embed.html         # Embeddable HTML for Webflow
│   └── webflow-embed.js           # Standalone embed script
├── package.json
├── tsconfig.json
├── next.config.js
├── webflow.config.json            # Webflow Cloud configuration
├── .webflowrc                     # Webflow CLI configuration
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm, yarn, or pnpm
- Webflow CLI (optional, for deployment)

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. (Optional) Install Webflow CLI globally:
```bash
npm install -g @webflow/webflow-cli
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment to Webflow Cloud

### Method 1: Using Webflow Dashboard (Recommended)

1. **Connect to GitHub:**
   - Push this repository to GitHub
   - Log in to your Webflow account
   - Navigate to your site's hosting settings
   - Select "Webflow Cloud" and connect your GitHub repository

2. **Configure Build Settings:**
   - The `webflow.config.json` file contains all necessary configuration
   - Webflow will automatically detect Next.js and use the correct settings
   - Build command: `npm run build`
   - Output directory: `.next`

3. **Deploy:**
   - Webflow will automatically build and deploy your application
   - Every push to your main branch will trigger a new deployment

### Method 2: Using Webflow CLI

1. **Install Webflow CLI globally:**
```bash
npm install -g @webflow/webflow-cli
```

2. **Authenticate:**
```bash
webflow login
```

3. **Link your project:**
```bash
webflow link
```

4. **Build and Deploy:**
```bash
npm run webflow:deploy
webflow deploy
```

Refer to [Webflow Cloud documentation](https://developers.webflow.com/webflow-cloud) for detailed deployment instructions.

### Configure CORS (if needed)

If you plan to embed the calculator in external Webflow pages, you may need to configure CORS headers. Add this to your API route if required:

```typescript
export async function POST(request: NextRequest) {
  const response = NextResponse.json(data);
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type');
  return response;
}
```

## Using the Calculator in Webflow

### Option 1: Deploy as Standalone Site

Deploy the entire Next.js application and use it as a standalone calculator site.

### Option 2: Embed in Existing Webflow Site

1. Deploy your Next.js application to get your API endpoint URL
2. In Webflow, add an "Embed" element to your page
3. Copy the contents of `public/webflow-embed.html`
4. Paste into the Embed element
5. Update the `API_ENDPOINT` variable with your deployed URL:
   ```javascript
   const API_ENDPOINT = 'https://your-deployed-url.com/api/calculate';
   ```
6. Publish your Webflow site

## API Documentation

### POST `/api/calculate`

Performs a calculation operation.

**Request Body:**
```json
{
  "operation": "add" | "subtract" | "multiply" | "divide" | "power" | "sqrt" | "percentage",
  "num1": number,
  "num2": number (optional, not required for sqrt)
}
```

**Response:**
```json
{
  "result": number | string
}
```

**Error Response:**
```json
{
  "error": "error message"
}
```

### GET `/api/calculate`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "Calculator API is running"
}
```

## Customization

### Styling

- Modify `app/calculator.css` to change the appearance of the standalone calculator
- Modify the `<style>` section in `public/webflow-embed.html` to customize the embedded version

### Adding Operations

To add new calculator operations:

1. Add the operation type to the `Operation` type in `app/api/calculate/route.ts`
2. Implement the logic in the switch statement
3. Add UI buttons in `app/page.tsx` and `public/webflow-embed.html`

### Example: Adding Modulo Operation

In `app/api/calculate/route.ts`:
```typescript
case 'modulo':
  if (typeof num2 !== 'number' || isNaN(num2)) {
    return NextResponse.json(
      { error: 'Invalid second number for modulo' },
      { status: 400 }
    );
  }
  result = num1 % num2;
  break;
```

## Testing

Test the API endpoint:

```bash
curl -X POST http://localhost:3000/api/calculate \
  -H "Content-Type: application/json" \
  -d '{"operation": "add", "num1": 5, "num2": 3}'
```

Expected response:
```json
{"result": 8}
```

## Troubleshooting

### Calculator displays "Error"
- Check browser console for error messages
- Verify API endpoint URL is correct
- Ensure the API is deployed and accessible

### CORS errors
- Add CORS headers to the API route (see deployment section)
- Verify your Webflow domain is allowed

### Calculations are slow
- Check network tab for API response times
- Verify edge runtime is enabled
- Consider adding request caching if needed

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Edge Runtime**: Fast, globally distributed API
- **React**: UI component library

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues related to:
- **Next.js**: Visit [Next.js documentation](https://nextjs.org/docs)
- **Webflow Cloud**: Visit [Webflow University](https://university.webflow.com/)
- **This project**: Open an issue in the repository

## Future Enhancements

Potential features to add:
- Scientific calculator functions (sin, cos, tan, log)
- Calculation history
- Keyboard support
- Memory functions (M+, M-, MR, MC)
- Theme customization
- Multi-step equation parsing

---

Built with Next.js for Webflow Cloud
