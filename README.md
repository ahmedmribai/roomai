# 🏠 RoomAI - Advanced AI-Powered Room Design

Transform any room instantly with our enhanced AI interior design platform. This is a significantly improved version of the original RoomGPT with modern features, better UX, and professional-grade functionality.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Nutlope/roomGPT&env=REPLICATE_API_KEY&project-name=room-ai&repo-name=roomai)

[![Room AI](./public/screenshot.png)](https://roomGPT.io)

## ✨ New Features & Improvements

### 🎨 **Enhanced Design Options**
- **17+ Design Themes**: Modern, Scandinavian, Industrial, Bohemian, Art Deco, Mid-Century, Rustic, Contemporary, Traditional, Eclectic, Luxury, Budget-Friendly, Eco-Friendly, and more
- **19+ Room Types**: Living rooms, bedrooms, kitchens, home theaters, kids rooms, nurseries, gyms, walk-in closets, balconies, basements, and more
- **Style Mixing**: Advanced AI understanding of complex design preferences

### 🚀 **Performance & User Experience**
- **Lightning-Fast Processing**: Optimized AI pipeline with 30-second generation times
- **Progress Indicators**: Real-time processing stages with estimated completion times
- **Smart Error Handling**: Contextual error messages with suggested solutions
- **Image Optimization**: Automatic compression and format optimization
- **Mobile-First Design**: Touch-optimized interface with camera integration

### 🔧 **Advanced Features**
- **Generation History**: Save and revisit up to 50 previous designs
- **Social Sharing**: Share directly to Twitter, Facebook, LinkedIn, Pinterest
- **Dark/Light Mode**: Automatic system preference detection with manual toggle
- **Multi-Image Upload**: Process multiple rooms simultaneously
- **Image Zoom & Preview**: Hover zoom and full-screen viewing
- **Keyboard Navigation**: Full accessibility with screen reader support

### 📊 **Analytics & Monitoring**
- **Performance Tracking**: Real-time FPS, memory usage, and load time monitoring
- **User Analytics**: Behavior tracking and usage insights
- **Error Reporting**: Automatic error detection and reporting
- **Web Vitals**: Core Web Vitals monitoring for optimal performance

### ♿ **Accessibility**
- **ARIA Labels**: Complete screen reader support
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Proper focus trapping and navigation
- **High Contrast**: WCAG compliant color schemes
- **Skip Links**: Quick navigation for assistive technologies

## 🏗️ How it works

RoomAI uses advanced ML models including [ControlNet](https://github.com/lllyasviel/ControlNet) to generate photorealistic room variations. The application features:

- **Smart Image Processing**: Automatic image optimization and validation
- **Progressive Enhancement**: Works on all devices with graceful degradation  
- **Real-time Feedback**: Live progress tracking and status updates
- **Intelligent Caching**: Reduced processing times for similar requests

The ML models are hosted on [Replicate](https://replicate.com) with [Bytescale](https://www.bytescale.com/) for optimized image storage and delivery.

## Running Locally

### Cloning the repository the local machine.

```bash
git clone https://github.com/Nutlope/roomGPT
```

### Creating a account on Replicate to get an API key.

1. Go to [Replicate](https://replicate.com/) to make an account.
2. Click on your profile picture in the top left corner, and click on "API Tokens".
3. Here you can find your API token. Copy it.

### Storing the API keys in .env

Create a file in root directory of project with env. And store your API key in it, as shown in the .example.env file.

If you'd also like to do rate limiting, create an account on UpStash, create a Redis database, and populate the two environment variables in `.env` as well. If you don't want to do rate limiting, you don't need to make any changes.

### Installing the dependencies.

```bash
npm install
```

### Running the application.

Then, run the application in the command line and it will be available at `http://localhost:3000`.

```bash
npm run dev
```

## One-Click Deploy

Deploy the example using [Vercel](https://vercel.com?utm_source=github&utm_medium=readme&utm_campaign=vercel-examples):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Nutlope/roomGPT&env=REPLICATE_API_KEY&project-name=room-GPT&repo-name=roomGPT)

## License

This repo is MIT licensed.
