const { useState } = React;

const fields = [
  {
    labelText: "Name",
    inputAttributes: {
      name: "name",
      type: "text",
      required: true,
    },
  },
  {
    labelText: "Email",
    inputAttributes: {
      name: "email",
      type: "email",
      required: true,
    },
  },
  {
    labelText: "Number of attendees",
    inputAttributes: {
      name: "attendees",
      type: "number",
      required: true,
      min: 1,
      max: 10,
    },
    initialValue: "1",
  },
  {
    labelText: "Dietary preferences (Optional)",
    inputAttributes: {
      name: "dietary-preferences",
      type: "text",
    },
  },
  {
    labelText: "Bringing Additional Guests?",
    inputAttributes: {
      name: "bringing-additional-guests",
      type: "checkbox",
    },
    initialValue: false,
    classes: ["inline"],
  },
];

function Field({
  labelText,
  inputAttributes,
  value,
  checked,
  onChange,
  classes = [],
}) {
  return (
    <label className={["fluid-fs", ...classes].join(" ")}>
      {labelText}
      <input
        {...inputAttributes}
        className="fluid-fs"
        value={value}
        checked={checked}
        onChange={onChange}
      />
    </label>
  );
}

export function EventRSVPForm() {
  const [values, setValues] = useState(
    Object.fromEntries(
      fields.map(({ inputAttributes: { name }, initialValue }) => [
        name,
        initialValue ?? "",
      ]),
    ),
  );

  const handleChange = (e) =>
    setValues((prev) => {
      if (e.target.type === "checkbox") {
        return { ...prev, [e.target.name]: e.target.checked };
      } else {
        return { ...prev, [e.target.name]: e.target.value };
      }
    });

  const [submittedValues, setSubmittedValues] = useState(null);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedValues(values);
  };

  return (
    <form id="rsvp-form" onSubmit={handleSubmit}>
      <h1 className="serif semibold fluid-fs">RSVP</h1>
      {fields.map((field) => {
        const { name, type } = field.inputAttributes;
        const isCheckbox = type === "checkbox";

        return (
          <Field
            key={name}
            {...field}
            value={isCheckbox ? undefined : values[name]}
            checked={isCheckbox ? values[name] : undefined}
            onChange={handleChange}
          />
        );
      })}
      <button type="submit" className="submit-btn fluid-fs">
        Submit
      </button>
      <div role="status">
        {submittedValues && (
          <div className="confirmation-container prose">
            <h2 className="bold fluid-fs">RSVP Submitted!</h2>
            {fields.map(({ labelText, inputAttributes: { name, type } }) => {
              const value = submittedValues[name];
              let valueDisplay;

              if (type === "checkbox") {
                valueDisplay = value ? "Yes" : "No";
              } else if (type === "number") {
                valueDisplay = Number(value);
              } else {
                valueDisplay = value || "None";
              }

              return (
                <p key={"confirmation-" + name}>
                  <span className="semibold">{labelText}: </span>
                  {valueDisplay}
                </p>
              );
            })}
          </div>
        )}
      </div>
    </form>
  );
}
