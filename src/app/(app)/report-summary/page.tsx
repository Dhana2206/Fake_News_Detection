import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, GanttChartSquare } from "lucide-react";

export default function ReportSummaryPage() {
    return (
        <div className="p-4 md:p-6 lg:p-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl">Report Summary</CardTitle>
                    <CardDescription>Review and manage all your past analysis reports.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center justify-center text-center py-16 border-2 border-dashed rounded-lg">
                        <GanttChartSquare className="h-16 w-16 text-muted-foreground mb-4" />
                        <h3 className="text-xl font-semibold">No Reports Yet</h3>
                        <p className="text-muted-foreground mt-2 max-w-sm">
                            Your analysis reports will appear here once you analyze content using our tools. This feature is currently under development.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
