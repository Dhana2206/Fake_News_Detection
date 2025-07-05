import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Fingerprint, Cube, FileLock } from "lucide-react";
import Image from "next/image";

export default function BlockchainVerificationPage() {
    return (
        <div className="p-4 md:p-6 lg:p-8 space-y-6">
            <Card>
                <CardHeader className="text-center">
                    <FileLock className="mx-auto h-16 w-16 text-primary mb-4" />
                    <CardTitle className="text-3xl">Blockchain-Based Content Verification</CardTitle>
                    <CardDescription className="max-w-2xl mx-auto text-lg">
                        A conceptual feature for creating a tamper-proof, decentralized ledger of verified information.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-12 pt-8">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="text-2xl font-semibold flex items-center gap-3"><Fingerprint className="w-8 h-8 text-primary" /> Creating a Digital Fingerprint</h3>
                            <p className="text-muted-foreground mt-2">
                                When a news article or piece of content is verified, our system would generate a unique cryptographic hash—a digital fingerprint—of that content. Any change to the content, no matter how small, would result in a completely different hash. This hash would represent the article in its original, verified state. This process is purely conceptual at this stage.
                            </p>
                        </div>
                        <Image src="https://placehold.co/600x400.png" data-ai-hint="digital fingerprint" alt="Digital Fingerprint" width={600} height={400} className="rounded-lg shadow-md" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                         <Image src="https://placehold.co/600x400.png" data-ai-hint="blockchain network" alt="Blockchain Network" width={600} height={400} className="rounded-lg shadow-md md:order-last" />
                        <div>
                            <h3 className="text-2xl font-semibold flex items-center gap-3"><Cube className="w-8 h-8 text-primary" /> Securing it on the Blockchain</h3>
                            <p className="text-muted-foreground mt-2">
                                This unique hash would then be recorded on a public blockchain. Because blockchain is a decentralized and immutable ledger, once a hash is recorded, it cannot be altered or deleted. This would create a permanent, publicly auditable record of verified content. Anyone could then re-calculate the hash of a piece of content and compare it to the one on the blockchain to confirm its authenticity. This functionality is part of our future vision.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
