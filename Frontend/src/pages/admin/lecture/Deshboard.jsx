import { Card,  CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";

function Deshboard() {
  return (
    <div className=" grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
      <Card>
        <CardHeader>
          <CardTitle>Total sales</CardTitle>
        </CardHeader>
      </Card>
    </div>
  );
}

export default Deshboard;
