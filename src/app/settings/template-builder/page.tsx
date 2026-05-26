"use client";

import React, { useState } from "react";
import { useMasterData } from "@/lib/context/MasterDataContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit, Plus, Trash2 } from "lucide-react";

export default function TemplateBuilderPage() {
  const { templates, setTemplates, operations, opContents, departments } = useMasterData();

  const [openDialog, setOpenDialog] = useState(false);
  type FormDataState = Record<string, string | string[]>;
  const [formData, setFormData] = useState<FormDataState>({});

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleContentToggle = (contentId: string) => {
    const selected = (formData.operationContentIds as string[]) || [];
    if (selected.includes(contentId)) {
      handleInputChange("operationContentIds", selected.filter((id) => id !== contentId));
    } else {
      handleInputChange("operationContentIds", [...selected, contentId]);
    }
  };

  const saveTemplate = () => {
    setTemplates([
      ...templates,
      {
        id: Date.now().toString(),
        name: formData.name as string,
        operationId: formData.operationId as string,
        operationContentIds: (formData.operationContentIds as string[]) || [],
        department: formData.department as string,
        description: formData.description as string,
        status: formData.status as string,

      }
    ]);
    setOpenDialog(false);
    setFormData({});
  };

  const getOperationName = (id: string) => operations.find(o => o.id === id)?.name || id;
  const getContentNames = (ids: string[]): string[] => {
    return opContents
      .filter((c) => ids.includes(c.id))
      .map((c) => c.name);
  };

  return (
    <div className="flex flex-col gap-6 max-w-8xl mx-auto min-h-[calc(100vh-8rem)]">
      <div className="flex flex-col gap-2 border-b pb-4">
        <h1 className="text-2xl font-bold text-[#1e3a8a]">Template Process Builder</h1>
        <p className="text-gray-500 text-sm">Combine a list of detailed Contents into a specific Component Template Name according to a pre-existing sequential operating order.</p>
      </div>

      <div className="bg-white p-6 rounded-lg border shadow-sm">
        <div className="flex justify-between items-center mb-6 border-b pb-2">
          <h2 className="text-lg font-semibold text-gray-800">Templates List</h2>
          <Dialog open={openDialog} onOpenChange={(open) => { setOpenDialog(open); if (!open) setFormData({}); }}>
            <DialogTrigger><Button className="bg-[#1e3a8a]"><Plus className="mr-2 h-4 w-4" /> Add Template</Button></DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader><DialogTitle>Add New Template</DialogTitle></DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="col-span-2 space-y-2"><label className="text-sm font-medium">Template Name</label><Input onChange={(e) => handleInputChange('name', e.target.value)} /></div>

                <div className="space-y-2"><label className="text-sm font-medium">Operation Name</label>
                  <Select onValueChange={(val) => val && handleInputChange('operationId', val as string)}>
                    <SelectTrigger><SelectValue placeholder="Select Operation" /></SelectTrigger>
                    <SelectContent>{operations.map(o => <SelectItem key={o.id} value={o.id}>{o.name}</SelectItem>)}</SelectContent>
                  </Select>
                </div>

                <div className="space-y-2"><label className="text-sm font-medium">Department</label>
                  <Select onValueChange={(val) => val && handleInputChange('department', val as string)}>
                    <SelectTrigger><SelectValue placeholder="Select Department" /></SelectTrigger>
                    <SelectContent>{departments.map(d => <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>)}</SelectContent>
                  </Select>
                </div>

                <div className="col-span-2 space-y-2"><label className="text-sm font-medium">Description</label><Input onChange={(e) => handleInputChange('description', e.target.value)} /></div>

                <div className="col-span-2 space-y-2"><label className="text-sm font-medium">List Operation Content</label>
                  <div className="flex flex-col gap-2 p-4 border rounded-md max-h-48 overflow-y-auto">
                    {opContents.length === 0 ? <p className="text-sm text-gray-500">No contents available. Add them in Master Data.</p> :
                      opContents.map(content => (
                        <div key={content.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={`content-${content.id}`}
                            checked={(formData.operationContentIds as string[] || []).includes(content.id)}
                            onCheckedChange={() => handleContentToggle(content.id)}
                          />
                          <label htmlFor={`content-${content.id}`} className="text-sm font-medium leading-none">{content.name} ({content.targetDays} days)</label>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
              <DialogFooter><Button onClick={saveTemplate} className="bg-[#1e3a8a]">Save Template</Button></DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        <Table>
          {/* HEADER */}
          <TableHeader className="bg-[#f8f8f8]">
            <TableRow className="hover:bg-[#f8f8f8] border-b border-gray-200">
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Template name
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Operation Name
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Operation Content
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Department
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Description
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Status
              </TableHead>
              <TableHead className="h-16 px-6 text-right text-[15px] font-semibold text-black">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          {/* BODY */}
          <TableBody>
            {templates.map((m) => (
              <TableRow
                key={m.id}
                className="
                border-b border-gray-200
                hover:bg-gray-50
                [&>td]:border-r
                [&>td]:border-gray-200
                [&>td:last-child]:border-r-0
              "
              >
                {/* MACHINE CODE */}
                <TableCell className="px-6 py-6 font-medium text-black">
                  {m.name}
                </TableCell>
                {/* DESCRIPTION */}
                <TableCell className="px-6 py-6 text-gray-500">
                  {getOperationName(m.operationId)}
                </TableCell>
                <TableCell className="w-auto">
                  <div className="flex flex-col gap-1">
                    {getContentNames(m.operationContentIds).map((content, index) => (
                      <span
                        key={index}
                        className="rounded-md border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                        {content}
                      </span>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="px-6 py-6 font-medium text-black">
                  {m.department}
                </TableCell>
                <TableCell className="px-6 py-6 font-medium text-black">
                  {m.description}
                </TableCell>
                {/* STATUS */}
                <TableCell className="px-6 py-6">
                  <span className="rounded-md border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                    {m.status}
                  </span>
                </TableCell>

                {/* ACTIONS */}
                <TableCell className="px-6 py-6">
                  <div className="flex items-center justify-end gap-2">
                    {/* LINK */}
                    {/* <Button
                      size="icon"
                      variant="ghost"
                      className="h-9 w-9 border border-gray-200 text-gray-500 hover:bg-gray-100"
                    >
                      <LinkIcon className="h-4 w-4" />
                    </Button> */}

                    {/* EDIT */}
                    <Button
                      size="icon"
                      className="h-9 w-9 bg-[#1d3b8b] hover:bg-[#163170]"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>

                    {/* DELETE */}
                    <Button
                      size="icon"
                      className="h-9 w-9 bg-red-500 hover:bg-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
