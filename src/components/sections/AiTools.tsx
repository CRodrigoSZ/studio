import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PoseFeedback } from '@/components/features/PoseFeedback';
import { ChoreographySuggestion } from '@/components/features/ChoreographySuggestion';
import { Bot, ScanLine } from 'lucide-react';

export function AiTools() {
  return (
    <SectionWrapper
      id="tools"
      title="AI-Powered Dance Tools"
      subtitle="Leverage cutting-edge AI to refine your technique and spark your creativity."
    >
      <Tabs defaultValue="pose-feedback" className="w-full">
        <TabsList className="grid w-full grid-cols-2 h-auto">
          <TabsTrigger value="pose-feedback" className="py-2 flex items-center gap-2">
            <ScanLine className="h-5 w-5" />
            <span className="hidden sm:inline">Pose Feedback</span>
          </TabsTrigger>
          <TabsTrigger value="choreography-suggestion" className="py-2 flex items-center gap-2">
            <Bot className="h-5 w-5" />
            <span className="hidden sm:inline">Choreography Helper</span>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="pose-feedback">
          <PoseFeedback />
        </TabsContent>
        <TabsContent value="choreography-suggestion">
          <ChoreographySuggestion />
        </TabsContent>
      </Tabs>
    </SectionWrapper>
  );
}
