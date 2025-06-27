'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Send } from "lucide-react";
import { FormEvent } from "react";

export function FeedbackForm() {
    const { toast } = useToast();

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        // In a real application, you would handle form submission here,
        // e.g., send the data to a backend API.
        toast({
            title: "Feedback Submitted",
            description: "Thank you for your feedback! We appreciate you helping us improve.",
        });
        (e.target as HTMLFormElement).reset();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="name">Your Name (Optional)</Label>
                    <Input id="name" name="name" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Your Email (Optional)</Label>
                    <Input id="email" name="email" type="email" placeholder="john@example.com" />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="feedback-type">Feedback Type</Label>
                <Select name="feedback-type" required>
                    <SelectTrigger id="feedback-type">
                        <SelectValue placeholder="Select a type..." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="suggestion">Feature Suggestion</SelectItem>
                        <SelectItem value="false-positive">Report False Positive</SelectItem>
                        <SelectItem value="false-negative">Report False Negative</SelectItem>
                        <SelectItem value="bug">Report a Bug</SelectItem>
                        <SelectItem value="general">General Feedback</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" name="message" placeholder="Please provide as much detail as possible..." className="min-h-[150px]" required />
            </div>
            <div className="flex justify-end">
                <Button type="submit" size="lg">
                    Send Feedback
                    <Send className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </form>
    )
}
