import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function EmbeddedPage() {
  return (
    <div className="container my-4">
      <h2 className="mb-3 text-center"></h2>
      
      {/* Bootstrap responsive embed */}
      <div className="ratio ratio-16x9">
        <iframe
          src="http://10.10.2.1" // Replace with your desired URL
          title="Embedded Website"
          allowFullScreen
          style={{ border: "none" }}
        ></iframe>
      </div>
    </div>
  );
}

export default EmbeddedPage;
