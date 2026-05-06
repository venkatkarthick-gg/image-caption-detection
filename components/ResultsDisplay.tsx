interface Object {
  label: string;
  score: number;
  box?: {
    xmin: number;
    ymin: number;
    xmax: number;
    ymax: number;
  };
}

interface ResultsDisplayProps {
  result: {
    caption: string;
    objects: Object[];
    imageUrl: string;
    processingTime: number;
  };
}

export default function ResultsDisplay({ result }: ResultsDisplayProps) {
  const { caption, objects, imageUrl, processingTime } = result;

  // Sort objects by score (confidence)
  const sortedObjects = [...objects].sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-6">
      {/* Processing Time */}
      <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600">
        ⏱️ Processing time: {(processingTime / 1000).toFixed(2)}s
      </div>

      {/* Image with Bounding Boxes */}
      <div className="space-y-2">
        <h3 className="font-semibold text-gray-800">Image</h3>
        <div className="relative w-full rounded-lg overflow-hidden bg-gray-100">
          <img
            src={imageUrl}
            alt="Processed"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>

      {/* Caption */}
      <div className="space-y-2">
        <h3 className="font-semibold text-gray-800">Caption</h3>
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 text-gray-800">
          <p className="text-lg leading-relaxed">{caption}</p>
        </div>
      </div>

      {/* Detected Objects */}
      <div className="space-y-2">
        <h3 className="font-semibold text-gray-800">
          Detected Objects ({objects.length})
        </h3>
        {objects.length > 0 ? (
          <div className="space-y-2">
            {sortedObjects.map((obj, idx) => (
              <div
                key={idx}
                className="bg-gray-50 rounded-lg p-3 flex justify-between items-center"
              >
                <span className="text-gray-800 font-medium capitalize">
                  {obj.label}
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full"
                      style={{
                        width: `${(obj.score * 100).toFixed(0)}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 font-semibold w-12">
                    {(obj.score * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-sm">No objects detected</p>
        )}
      </div>

      {/* Detection Summary */}
      {objects.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-gray-700">
          <p>
            <strong>Summary:</strong> Detected{' '}
            <span className="font-semibold">{objects.length}</span> object
            {objects.length !== 1 ? 's' : ''} in the image. Most confident
            detection: <span className="font-semibold">{sortedObjects[0].label}</span> at{' '}
            <span className="font-semibold">
              {(sortedObjects[0].score * 100).toFixed(1)}%
            </span>{' '}
            confidence.
          </p>
        </div>
      )}
    </div>
  );
}
