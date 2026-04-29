import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, ShieldAlert } from 'lucide-react';

const IntelligenceFeed = () => {
    const [reports, setReports] = useState([]);

    useEffect(() => {
        // Replace with your FastAPI URL
        axios.get('http://127.0.0.1:8000/api/v1/reports')
            .then(res => {
                setReports(res.data.results)
            })
            .catch(err => console.error("API Error:", err));
    }, []);

    return (
        <Card className="w-full bg-slate-950 text-slate-50 border-slate-800">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                    <ShieldAlert className="text-blue-500" />
                    Strategic Intelligence Feed
                </CardTitle>
                <Badge variant="outline" className="text-blue-400 border-blue-900 bg-blue-950/50">
                    Live OSINT Data
                </Badge>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow className="border-slate-800">
                            <TableHead className="text-slate-400">Source</TableHead>
                            <TableHead className="text-slate-400">Report Title</TableHead>
                            <TableHead className="text-slate-400">Date</TableHead>
                            <TableHead className="text-right text-slate-400">Link</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {reports?.map((report) => (
                            <TableRow key={report.id} className="border-slate-800 hover:bg-slate-900/50 transition-colors">
                                <TableCell className="font-medium text-blue-300">
                                    {report.source}
                                </TableCell>
                                <TableCell>{report.title}</TableCell>
                                <TableCell className="text-slate-500">
                                    {new Date(report.published_date).toLocaleDateString()}
                                </TableCell>
                                <TableCell className="text-right">
                                    <a href={report.link} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white inline-flex items-center gap-1">
                                        Source <ExternalLink size={14} />
                                    </a>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
};

export default IntelligenceFeed;
