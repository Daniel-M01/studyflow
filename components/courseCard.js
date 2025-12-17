export default function CourseCard({ course, onDelete, onEdit }) {
  return (
    <div className="border p-4 rounded flex justify-between items-center">
      <div>
        <h3 className="font-semibold">{course.name}</h3>
        <p className="text-sm text-gray-600">
          {course.instructor} — {course.term}
        </p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => onEdit(course)}
          className="text-blue-600 text-sm"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(course.id)}
          className="text-red-600 text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
