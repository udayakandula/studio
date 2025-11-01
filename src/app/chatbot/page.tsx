import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs';
import {ChatPanel} from '@/components/chatbot/chat-panel';
import {generalCareerQuestions} from '@/ai/flows/general-career-questions';
import {professionalCareerGuidance} from '@/ai/flows/professional-career-guidance';
import {Lightbulb, UserCheck, Milestone} from 'lucide-react';
import {CareerPathPanel} from '@/components/chatbot/career-path-panel';
import {careerPathRoadmap} from '@/ai/flows/career-path-roadmap';

export default function ChatbotPage() {
  return (
    <div className="flex h-[calc(100vh-10rem)] flex-col">
      <div className="mb-4">
        <h1 className="font-headline text-4xl font-bold">AI Career Advisor</h1>
        <p className="text-muted-foreground">Your personal guide to the professional world.</p>
      </div>
      <Tabs defaultValue="general" className="flex flex-1 flex-col">
        <TabsList className="mx-auto grid w-full max-w-lg grid-cols-3">
          <TabsTrigger value="general">
            <Lightbulb className="mr-2 h-4 w-4" /> General Q&A
          </TabsTrigger>
          <TabsTrigger value="professional">
            <UserCheck className="mr-2 h-4 w-4" /> Professional Mode
          </TabsTrigger>
          <TabsTrigger value="roadmap">
            <Milestone className="mr-2 h-4 w-4" /> Career Path
          </TabsTrigger>
        </TabsList>
        <TabsContent value="general" className="mt-4 flex-1">
          <ChatPanel
            aiAction={generalCareerQuestions}
            initialMessage="Hello! I can answer general questions about career options and educational paths. What's on your mind?"
            placeholder="e.g., What are some high-paying jobs in tech?"
          />
        </TabsContent>
        <TabsContent value="professional" className="mt-4 flex-1">
          <ChatPanel
            aiAction={professionalCareerGuidance}
            initialMessage="Hello! As a professional advisor, I can offer in-depth guidance. Ask me anything about your career."
            placeholder="e.g., What is the job outlook for data scientists?"
          />
        </TabsContent>
        <TabsContent value="roadmap" className="mt-4 flex-1">
          <CareerPathPanel aiAction={careerPathRoadmap} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
