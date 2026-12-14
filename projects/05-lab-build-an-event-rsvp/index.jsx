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
    initialValue: 1,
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
  onChangeHandler,
  classes = [],
}) {
  return (
    <label className={["fluid-fs", ...classes].join(" ")}>
      {labelText}
      <input
        {...inputAttributes}
        className="fluid-fs"
        value={value}
        onChange={onChangeHandler}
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

  const handleChange = (e) => {
    return setValues((prev) => {
      if (e.target.type === "checkbox") {
        return { ...prev, [e.target.name]: e.target.checked };
      } else {
        return { ...prev, [e.target.name]: e.target.value };
      }
    });
  };

  const [showConfirmation, setShowConfirmation] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setShowConfirmation(true);
  };

  return (
    <form id="rsvp-form" onSubmit={handleSubmit}>
      <h1 className="serif semibold fluid-fs">RSVP</h1>
      {fields.map((field) => {
        const { name, type } = field.inputAttributes;

        return (
          <Field
            key={name}
            {...field}
            value={type !== "checkbox" && values[name]}
            checked={type === "checkbox" && values[name]}
            onChangeHandler={handleChange}
          />
        );
      })}
      <button type="submit" className="submit-btn fluid-fs">
        Submit
      </button>
      {showConfirmation && (
        <div role="status" className="confirmation-container prose">
          <h2 className="bold fluid-fs">RSVP Submitted!</h2>
          {Object.entries(values).map(([name, value]) => {
            const { labelText } = fields.find(
              ({ inputAttributes }) => inputAttributes.name === name,
            );
            let valueDisplay;
            if (typeof value === "boolean") {
              valueDisplay = value ? "Yes" : "No";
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
    </form>
  );
}
