import { DeepfakeDetector } from "@/components/deepfake-detector";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DeepfakeDetectorPage() {
    return (
        <div className="p-4 md:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl">Deepfake Detector</CardTitle>
                    <CardDescription>Upload an image or video file. Our AI will check for signs of manipulation and deepfakes.</CardDescription>
                </CardHeader>
                <CardContent>
                    <DeepfakeDetector />
                </CardContent>
            </Card>
        </div>
    )
}
