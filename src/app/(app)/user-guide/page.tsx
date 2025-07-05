import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqItems = [
    {
        question: "What types of files can I upload for deepfake detection?",
        answer: "You can upload common image formats (JPEG, PNG, WEBP) and video formats (MP4, MOV, AVI). For best results, please ensure the file size is under 50MB."
    },
    {
        question: "How do I use the Fake News Checker?",
        answer: "You have two options. You can either paste the full text of an article or social media post directly into the text area, or you can paste the URL of a news article into the URL tab. Both methods will provide a detailed analysis."
    },
    {
        question: "What does the 'Trust Score' mean?",
        answer: "The trust score is a percentage (0-100%) that represents our AI's confidence in the authenticity and reliability of the content. A higher score indicates a higher likelihood that the content is genuine and trustworthy. Scores are not absolute guarantees but are strong indicators based on our analysis."
    },
    {
        question: "How does the Live News Scanner work?",
        answer: "The Live News Scanner takes a topic you provide and searches for currently trending articles related to it from various news sources. It then provides a quick summary and trust analysis for each article, allowing you to get a broad overview of the media landscape on a specific issue."
    },
    {
        question: "Can this system detect all fakes with 100% accuracy?",
        answer: "While our AI models are highly advanced, no detection tool can be 100% accurate. New methods for creating deepfakes and misinformation are constantly emerging. This tool is a powerful assistant for your judgment, but critical thinking and cross-referencing sources remain important."
    },
    {
        question: "How can I spot misinformation myself?",
        answer: "Beyond using our tool, developing critical thinking skills is key. Here are some tips:\n\n- **Check the Source:** Is it a reputable news organization or an unfamiliar blog? Look for an 'About Us' page.\n- **Read Beyond the Headline:** Headlines can be intentionally sensational to get clicks. Read the full article.\n- **Check the Author:** Is there an author? A quick search can tell you if they are credible.\n- **Look for Supporting Sources:** Does the article cite credible sources? Can you verify them?\n- **Check the Date:** Old news stories can be re-shared out of context.\n- **Is it a Joke?:** Satirical sites are popular. If it seems too outlandish, it might be satire.\n- **Check Your Biases:** We are all more likely to believe information that confirms our existing beliefs. Be objective.\n- **Ask the Experts:** Consult fact-checking websites when you are unsure."
    },
    {
        question: "Is my data safe when I use this service?",
        answer: "We take user privacy seriously. Uploaded media and text are analyzed on secure servers and are not stored long-term or used for any purpose other than providing you with the analysis report. We do not share your data with third parties."
    }
]

export default function UserGuidePage() {
    return (
        <div className="p-4 md:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl">User Guide & FAQ</CardTitle>
                    <CardDescription>Find answers to common questions about using the Fake News Detection System.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                        {faqItems.map((item, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                                <AccordionContent>
                                    <p className="whitespace-pre-line">{item.answer}</p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </CardContent>
            </Card>
        </div>
    )
}
