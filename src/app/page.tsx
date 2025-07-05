'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

export default function LoginPage() {
    const { toast } = useToast();
    const router = useRouter();

    const handleSignUp = (e: FormEvent) => {
        e.preventDefault();
        toast({
            title: "Account Created",
            description: "You have successfully signed up. Redirecting to your dashboard...",
        });
        // Redirect to dashboard after a short delay to let user see the toast
        setTimeout(() => {
            router.push('/dashboard');
        }, 1500);
    };

    const handleLogin = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const email = (e.currentTarget.elements.namedItem('login-email') as HTMLInputElement).value;

        // Mocking user check. In a real app, this would be an API call.
        // Let's assume 'user@example.com' is an existing user.
        if (email.toLowerCase() === 'user@example.com') {
            toast({
                title: "Login Successful",
                description: "Redirecting to your dashboard...",
            });
            setTimeout(() => {
                router.push('/dashboard');
            }, 1000);
        } else {
            toast({
                variant: "destructive",
                title: "Authentication Failed",
                description: "User not found. Please sign up to create an account.",
            });
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
            <div className="w-full max-w-md">
                <Card className="shadow-2xl">
                    <CardHeader className="text-center">
                        <div className="flex justify-center items-center mb-4">
                             <div className="p-3 rounded-lg bg-primary text-primary-foreground">
                                <ShieldCheck className="h-8 w-8" />
                            </div>
                        </div>
                        <CardTitle className="text-3xl">Welcome to the Fake News Detection System</CardTitle>
                        <CardDescription>Sign in or create an account to continue.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="login" className="w-full">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="login">Login</TabsTrigger>
                                <TabsTrigger value="signup">Sign Up</TabsTrigger>
                            </TabsList>
                            <TabsContent value="login" className="space-y-6 pt-6">
                                <form onSubmit={handleLogin} className="space-y-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="login-email">Email</Label>
                                        <Input id="login-email" name="login-email" type="email" placeholder="user@example.com" required />
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="login-password">Password</Label>
                                            <Link href="#" className="text-sm text-primary hover:underline">
                                                Forgot password?
                                            </Link>
                                        </div>
                                        <Input id="login-password" type="password" required />
                                    </div>
                                    <Button type="submit" className="w-full" size="lg">
                                        Login
                                    </Button>
                                </form>
                            </TabsContent>
                            <TabsContent value="signup" className="space-y-6 pt-6">
                                <form onSubmit={handleSignUp} className="space-y-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="signup-name">Full Name</Label>
                                        <Input id="signup-name" placeholder="John Doe" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="signup-email">Email</Label>
                                        <Input id="signup-email" type="email" placeholder="john@example.com" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="signup-password">Password</Label>
                                        <Input id="signup-password" type="password" required />
                                    </div>
                                    <Button type="submit" className="w-full" size="lg">
                                        Create Account
                                    </Button>
                                </form>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
