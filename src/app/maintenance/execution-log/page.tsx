"use client";

import React, { useState } from "react";
import { useMasterData } from "@/lib/context/MasterDataContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Wrench, CheckCircle, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function MaintenanceExecutionPage() {
  const { machines, maintenanceChecks, maintenanceLogs, setMaintenanceLogs } = useMasterData();
  
  const [machineId, setMachineId] = useState("");
  const [checkId, setCheckId] = useState("");
  const [criteriaAssessment, setCriteriaAssessment] = useState("");
  const [checkingMethod, setCheckingMethod] = useState("");
  const [result, setResult] = useState("");
  const [note, setNote] = useState("");

  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!machineId || !checkId || !result) return;

    const newLog = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleString(),
      machineId,
      checkId,
      criteriaAssessment,
      checkingMethod,
      result,
      note
    };

    setMaintenanceLogs([newLog, ...maintenanceLogs]);
    
    // Reset form
    setMachineId("");
    setCheckId("");
    setCriteriaAssessment("");
    setCheckingMethod("");
    setResult("");
    setNote("");
  };

  const getMachineName = (id: string) => machines.find(m => m.id === id)?.name || id;
  const getCheckName = (id: string) => maintenanceChecks.find(c => c.id === id)?.name || id;

  return (
    <div className="flex flex-col gap-6 max-w-8xl mx-auto min-h-[calc(100vh-8rem)]">
      <div className="flex flex-col gap-2 border-b pb-4">
        <h1 className="text-2xl font-bold text-[#1e3a8a] flex items-center gap-2">
          <Wrench className="h-6 w-6" />
          Maintenance Execution System
        </h1>
        <p className="text-gray-500 text-sm">Update and track periodic machine inspections and asset depreciation indicators.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Inspection Form */}
        <Card className="md:col-span-1 shadow-md">
          <CardHeader className="bg-blue-50 border-b border-blue-100 rounded-t-lg">
            <CardTitle className="text-[#1e3a8a]">Execute Inspection</CardTitle>
            <CardDescription>Log a maintenance evaluation.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleLogSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Machine</label>
                <Select value={machineId} onValueChange={(val) => val && setMachineId(val)} required>
                  <SelectTrigger><SelectValue placeholder="Select Machine" /></SelectTrigger>
                  <SelectContent>
                    {machines.map(m => <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Inspection Category</label>
                <Select value={checkId} onValueChange={(val) => val && setCheckId(val)} required>
                  <SelectTrigger><SelectValue placeholder="Select Check" /></SelectTrigger>
                  <SelectContent>
                    {maintenanceChecks.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Criteria Assessment</label>
                <Input value={criteriaAssessment} onChange={e => setCriteriaAssessment(e.target.value)} placeholder="e.g. Oil level between MIN and MAX" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Checking Method</label>
                <Input value={checkingMethod} onChange={e => setCheckingMethod(e.target.value)} placeholder="e.g. Visual inspection" />
              </div>

              <div className="space-y-2 pt-2">
                <label className="text-sm font-medium block mb-2">Inspection Result</label>
                <div className="flex gap-4">
                  <div 
                    onClick={() => setResult("Good")}
                    className={`flex-1 flex flex-col items-center justify-center p-3 border rounded-lg cursor-pointer transition-colors ${result === "Good" ? "bg-green-100 border-green-500 text-green-700" : "bg-gray-50 hover:bg-gray-100"}`}
                  >
                    <CheckCircle className="h-6 w-6 mb-1" />
                    <span className="font-semibold">Good</span>
                  </div>
                  <div 
                    onClick={() => setResult("NG")}
                    className={`flex-1 flex flex-col items-center justify-center p-3 border rounded-lg cursor-pointer transition-colors ${result === "NG" ? "bg-red-100 border-red-500 text-red-700" : "bg-gray-50 hover:bg-gray-100"}`}
                  >
                    <XCircle className="h-6 w-6 mb-1" />
                    <span className="font-semibold">NG (No Good)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Note</label>
                <Input value={note} onChange={e => setNote(e.target.value)} placeholder="Optional observations..." />
              </div>

              <Button type="submit" className="w-full bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white font-bold mt-4">
                Save Maintenance Log
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* History Table */}
        <Card className="md:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>Maintenance History</CardTitle>
            <CardDescription>Transparent overview of equipment maintenance logs.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Machine</TableHead>
                    <TableHead>Check Name</TableHead>
                    <TableHead>Criteria / Method</TableHead>
                    <TableHead>Result</TableHead>
                    <TableHead>Note</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {maintenanceLogs.length === 0 ? (
                    <TableRow><TableCell colSpan={6} className="text-center text-gray-500 py-8">No maintenance logs recorded.</TableCell></TableRow>
                  ) : (
                    maintenanceLogs.map(log => (
                      <TableRow key={log.id}>
                        <TableCell className="whitespace-nowrap text-xs text-gray-500">{log.timestamp}</TableCell>
                        <TableCell className="font-medium">{getMachineName(log.machineId)}</TableCell>
                        <TableCell>{getCheckName(log.checkId)}</TableCell>
                        <TableCell className="text-xs">
                          <div className="text-gray-700"><span className="font-semibold">Crit:</span> {log.criteriaAssessment}</div>
                          <div className="text-gray-500"><span className="font-semibold">Meth:</span> {log.checkingMethod}</div>
                        </TableCell>
                        <TableCell>
                          {log.result === "Good" ? (
                            <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Good</Badge>
                          ) : (
                            <Badge className="bg-red-100 text-red-800 hover:bg-red-200">NG</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-xs text-gray-500 max-w-[150px] truncate">{log.note}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
