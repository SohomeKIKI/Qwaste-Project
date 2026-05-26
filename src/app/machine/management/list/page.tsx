"use client";

import React, { useState } from "react";
import { Search, Plus, Eye, Edit, Trash2, Link as LinkIcon, Settings2, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMasterData } from "@/lib/context/MasterDataContext";



export default function MachineListPage() {
  const { machines, setMachines } = useMasterData();
  return (
    <div className="flex flex-col gap-6 bg-white rounded-lg p-6 shadow-sm border border-gray-100 min-h-[calc(100vh-8rem)]">

      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-4">
        <h1 className="text-xl font-bold text-[#1e3a8a]">Machine List Management</h1>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <Input
              type="text"
              placeholder="Search machine list by..."
              className="pl-8 bg-gray-50 border-gray-200"
            />
          </div>

          <div className="flex items-center gap-2">
            <Select defaultValue="yenson">
              <SelectTrigger className="w-[120px] bg-gray-50 border-gray-200">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yenson">Yên Sơn</SelectItem>
                <SelectItem value="thuanhung">Thuận Hưng</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="xuong6">
              <SelectTrigger className="w-[160px] bg-green-50 border-green-200 text-green-700 font-medium">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="xuong6">Yên Sơn Xưởng 6</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="mongam">
              <SelectTrigger className="w-[120px] bg-[#1e3a8a]/10 border-[#1e3a8a]/20 text-[#1e3a8a] font-medium">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mongam">Mộng Âm</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button className="bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 text-white shadow-sm whitespace-nowrap">
            <Plus className="mr-2 h-4 w-4" /> Add Machine
          </Button>
        </div>
      </div>

      {/* Sub Header */}
      <div className="flex items-center justify-between text-sm text-gray-500 py-2">
        <div className="flex items-center gap-2">
          <Settings2 className="h-4 w-4 text-[#1e3a8a]" />
          <span className="font-medium text-gray-700">7 machines</span>
        </div>
        <div className="flex items-center gap-2">
          {/* Active filters display */}
        </div>
      </div>

      {/* Data Table */}

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <Table>
          {/* HEADER */}
          <TableHeader className="bg-[#f8f8f8]">
            <TableRow className="hover:bg-[#f8f8f8] border-b border-gray-200">
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Machine Name
              </TableHead>
              <TableHead className="h-s16 px-6 text-[15px] font-semibold text-black">
                Manufacturer
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Manufacturing Code
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Managment Code
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Machine Number
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Series Number
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Asset Number
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Factory Entry Date
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Inspection Date
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Start Date of Use
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Place of Use
              </TableHead>
              <TableHead className="h-16 px-6 text-[15px] font-semibold text-black">
                Machine Type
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
            {machines.map((machine) => (
              <TableRow
                key={machine.id}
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
                  {machine.name}
                </TableCell>

                {/* NAME */}
                <TableCell className="px-6 py-6 font-medium text-black">
                  {machine.manufacturer}
                </TableCell>

                {/* DESCRIPTION */}
                <TableCell className="px-6 py-6 text-gray-500">
                  {machine.manufacturingCode}
                </TableCell>

                {/* SPACE */}
                <TableCell className="px-6 py-6">
                  <span className="rounded-md border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                    {machine.managementCode}
                  </span>
                </TableCell>

                {/* PROPERTY CODE */}
                <TableCell className="px-6 py-6 text-cyan-500">
                  {machine.machineNumber}
                </TableCell>

                {/* POWER */}
                <TableCell className="px-6 py-6">
                  <span className="rounded-md border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-500">
                    {machine.serialNumber}
                  </span>
                </TableCell>

                {/* STATUS */}
                <TableCell className="px-6 py-6">
                  <span className="rounded-md border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                    {machine.assetNumber}
                  </span>
                </TableCell>
                <TableCell className="px-6 py-6">
                  <span className="rounded-md border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                    {machine.factoryEntryDate}
                  </span>
                </TableCell>
                <TableCell className="px-6 py-6">
                  <span className="rounded-md border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                    {machine.inspectionDate}
                  </span>
                </TableCell>
                <TableCell className="px-6 py-6">
                  <span className="rounded-md border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                    {machine.startDateOfUse}
                  </span>
                </TableCell>
                <TableCell className="px-6 py-6">
                  <span className="rounded-md border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                    {machine.placeOfUse}
                  </span>
                </TableCell>
                <TableCell className="px-6 py-6">
                  <span className="rounded-md border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                    {machine.machineType}
                  </span>
                </TableCell>
                <TableCell className="px-6 py-6">
                  <span className="rounded-md border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
                    {machine.status}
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


      {/* Pagination */}
      <div className="flex items-center justify-between pt-4 text-sm text-gray-500">
        <div>1-7 of 7 items</div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled>
            {"<"}
          </Button>
          <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-blue-50 text-[#1e3a8a] border-[#1e3a8a]/30">
            1
          </Button>
          <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled>
            {">"}
          </Button>
          <Select defaultValue="10">
            <SelectTrigger className="w-[80px] h-8 text-xs bg-gray-50">
              <SelectValue placeholder="10 / page" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10 / page</SelectItem>
              <SelectItem value="20">20 / page</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
