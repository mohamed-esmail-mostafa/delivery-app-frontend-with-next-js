
import React from "react";
import { Blocks } from "react-loader-spinner";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-blue-950/40 backdrop-blur-sm">
      <Blocks
        height="clamp(45px, 10vw, 80px)"
        width="clamp(45px, 10vw, 80px)"
        // color="#fd4a12"
        color="red"
        ariaLabel="blocks-loading"
        wrapperClass="blocks-wrapper"
        visible={true}
      />
    </div>
  );
}
