/**
 * ============================================
 * FORMS & EVENTS - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Event handling
 * - Synthetic events
 * - Form handling
 * - Validation basics
 */

import React, { useState, useRef } from 'react';

// ============================================
// 1. EVENT HANDLING
// ============================================

/**
 * EVENT HANDLING
 * 
 * React Events:
 * - Synthetic events (cross-browser compatible)
 * - camelCase naming (onClick, not onclick)
 * - Pass function, not string
 * - Event pooling (React 16 and earlier)
 */

// Basic Event Handling
function BasicEventHandler() {
  const handleClick = () => {
    alert('Button clicked!');
  };
  
  return <button onClick={handleClick}>Click me</button>;
}

// Inline Event Handler
function InlineEventHandler() {
  return (
    <button onClick={() => alert('Clicked!')}>
      Click me
    </button>
  );
}

// Event Handler with Parameters
function EventWithParameters() {
  const handleClick = (id, name) => {
    console.log('ID:', id, 'Name:', name);
  };
  
  return (
    <button onClick={() => handleClick(1, 'John')}>
      Click me
    </button>
  );
}

// Multiple Event Handlers
function MultipleEvents() {
  const handleClick = () => console.log('Clicked');
  const handleMouseEnter = () => console.log('Mouse entered');
  const handleMouseLeave = () => console.log('Mouse left');
  
  return (
    <button
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      Hover and Click
    </button>
  );
}

// Event Object
function EventObject() {
  const handleClick = (e) => {
    console.log('Event:', e);
    console.log('Target:', e.target);
    console.log('Type:', e.type);
    e.preventDefault(); // Prevent default behavior
  };
  
  return (
    <a href="/" onClick={handleClick}>
      Click me (prevented)
    </a>
  );
}

// ============================================
// 2. SYNTHETIC EVENTS
// ============================================

/**
 * SYNTHETIC EVENTS
 * 
 * What are they?
 * - React's cross-browser wrapper around native events
 * - Same interface as native events
 * - Normalized across browsers
 * 
 * Properties:
 * - e.preventDefault()
 * - e.stopPropagation()
 * - e.target
 * - e.currentTarget
 * - e.nativeEvent (access to native event)
 */

// preventDefault
function PreventDefaultExample() {
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent form submission
    console.log('Form submitted');
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" />
      <button type="submit">Submit</button>
    </form>
  );
}

// stopPropagation
function StopPropagationExample() {
  const handleParentClick = () => {
    console.log('Parent clicked');
  };
  
  const handleChildClick = (e) => {
    e.stopPropagation(); // Stop event bubbling
    console.log('Child clicked');
  };
  
  return (
    <div onClick={handleParentClick} style={{ padding: '20px', background: 'lightblue' }}>
      Parent
      <div onClick={handleChildClick} style={{ padding: '10px', background: 'lightgreen' }}>
        Child (click won't bubble)
      </div>
    </div>
  );
}

// target vs currentTarget
function TargetVsCurrentTarget() {
  const handleClick = (e) => {
    console.log('target:', e.target); // Element that triggered event
    console.log('currentTarget:', e.currentTarget); // Element with handler
  };
  
  return (
    <div onClick={handleClick} style={{ padding: '20px', background: 'lightblue' }}>
      <button>Button 1</button>
      <button>Button 2</button>
    </div>
  );
}

// nativeEvent
function NativeEventExample() {
  const handleClick = (e) => {
    console.log('Synthetic event:', e);
    console.log('Native event:', e.nativeEvent);
  };
  
  return <button onClick={handleClick}>Click me</button>;
}

// ============================================
// 3. FORM HANDLING
// ============================================

/**
 * FORM HANDLING
 * 
 * Controlled Components:
 * - Form elements controlled by React state
 * - Value set via props
 * - Changes handled via callbacks
 * 
 * Uncontrolled Components:
 * - Form elements controlled by DOM
 * - Use refs to access values
 */

// Controlled Form
function ControlledForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form data:', formData);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
      />
      <input
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <input
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Password"
      />
      <button type="submit">Submit</button>
    </form>
  );
}

// Uncontrolled Form
function UncontrolledForm() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      name: nameRef.current.value,
      email: emailRef.current.value
    };
    console.log('Form data:', formData);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input ref={nameRef} placeholder="Name" />
      <input ref={emailRef} type="email" placeholder="Email" />
      <button type="submit">Submit</button>
    </form>
  );
}

// Multiple Input Types
function MultipleInputTypes() {
  const [formData, setFormData] = useState({
    text: '',
    email: '',
    password: '',
    number: 0,
    date: '',
    checkbox: false,
    radio: 'option1',
    select: 'option1',
    textarea: ''
  });
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };
  
  return (
    <form>
      <input
        name="text"
        type="text"
        value={formData.text}
        onChange={handleChange}
        placeholder="Text"
      />
      <input
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <input
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Password"
      />
      <input
        name="number"
        type="number"
        value={formData.number}
        onChange={handleChange}
      />
      <input
        name="date"
        type="date"
        value={formData.date}
        onChange={handleChange}
      />
      <label>
        <input
          name="checkbox"
          type="checkbox"
          checked={formData.checkbox}
          onChange={handleChange}
        />
        Checkbox
      </label>
      <div>
        <label>
          <input
            name="radio"
            type="radio"
            value="option1"
            checked={formData.radio === 'option1'}
            onChange={handleChange}
          />
          Option 1
        </label>
        <label>
          <input
            name="radio"
            type="radio"
            value="option2"
            checked={formData.radio === 'option2'}
            onChange={handleChange}
          />
          Option 2
        </label>
      </div>
      <select name="select" value={formData.select} onChange={handleChange}>
        <option value="option1">Option 1</option>
        <option value="option2">Option 2</option>
        <option value="option3">Option 3</option>
      </select>
      <textarea
        name="textarea"
        value={formData.textarea}
        onChange={handleChange}
        placeholder="Textarea"
      />
    </form>
  );
}

// Dynamic Form Fields
function DynamicFormFields() {
  const [fields, setFields] = useState([{ id: 1, value: '' }]);
  
  const addField = () => {
    setFields([...fields, { id: Date.now(), value: '' }]);
  };
  
  const removeField = (id) => {
    setFields(fields.filter(field => field.id !== id));
  };
  
  const updateField = (id, value) => {
    setFields(fields.map(field =>
      field.id === id ? { ...field, value } : field
    ));
  };
  
  return (
    <div>
      {fields.map(field => (
        <div key={field.id}>
          <input
            value={field.value}
            onChange={(e) => updateField(field.id, e.target.value)}
            placeholder="Field"
          />
          <button onClick={() => removeField(field.id)}>Remove</button>
        </div>
      ))}
      <button onClick={addField}>Add Field</button>
    </div>
  );
}

// ============================================
// 4. VALIDATION BASICS
// ============================================

/**
 * FORM VALIDATION
 * 
 * Types:
 * 1. Client-side validation
 * 2. Real-time validation
 * 3. On-submit validation
 * 4. Custom validation rules
 */

// Basic Validation
function BasicValidation() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  
  const validate = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log('Form is valid:', formData);
    }
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
        />
        {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}
      </div>
      <div>
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
        />
        {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}

// Real-time Validation
function RealTimeValidation() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  
  const handleChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    
    // Real-time validation
    if (value && !/\S+@\S+\.\S+/.test(value)) {
      setError('Invalid email format');
    } else {
      setError('');
    }
  };
  
  return (
    <div>
      <input
        type="email"
        value={email}
        onChange={handleChange}
        placeholder="Email"
      />
      {error && <span style={{ color: 'red' }}>{error}</span>}
    </div>
  );
}

// Custom Validation Rules
function CustomValidation() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  
  const validationRules = {
    username: {
      required: true,
      minLength: 3,
      maxLength: 20,
      pattern: /^[a-zA-Z0-9_]+$/
    },
    password: {
      required: true,
      minLength: 8,
      mustContain: ['uppercase', 'lowercase', 'number']
    },
    confirmPassword: {
      required: true,
      match: 'password'
    }
  };
  
  const validate = (name, value) => {
    const rules = validationRules[name];
    const newErrors = { ...errors };
    
    if (rules.required && !value) {
      newErrors[name] = `${name} is required`;
      return newErrors;
    }
    
    if (rules.minLength && value.length < rules.minLength) {
      newErrors[name] = `${name} must be at least ${rules.minLength} characters`;
      return newErrors;
    }
    
    if (rules.maxLength && value.length > rules.maxLength) {
      newErrors[name] = `${name} must be at most ${rules.maxLength} characters`;
      return newErrors;
    }
    
    if (rules.pattern && !rules.pattern.test(value)) {
      newErrors[name] = `${name} format is invalid`;
      return newErrors;
    }
    
    if (name === 'password' && rules.mustContain) {
      const hasUpper = /[A-Z]/.test(value);
      const hasLower = /[a-z]/.test(value);
      const hasNumber = /[0-9]/.test(value);
      
      if (!hasUpper || !hasLower || !hasNumber) {
        newErrors[name] = 'Password must contain uppercase, lowercase, and number';
        return newErrors;
      }
    }
    
    if (name === 'confirmPassword' && value !== formData.password) {
      newErrors[name] = 'Passwords do not match';
      return newErrors;
    }
    
    delete newErrors[name];
    return newErrors;
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(validate(name, value));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    Object.keys(formData).forEach(key => {
      newErrors = { ...newErrors, ...validate(key, formData[key]) };
    });
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      console.log('Form is valid:', formData);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Username"
        />
        {errors.username && <span style={{ color: 'red' }}>{errors.username}</span>}
      </div>
      <div>
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
        />
        {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}
      </div>
      <div>
        <input
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm Password"
        />
        {errors.confirmPassword && <span style={{ color: 'red' }}>{errors.confirmPassword}</span>}
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}

// Validation Hook
function useFormValidation(initialValues, validationRules) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  
  const validate = (name, value) => {
    const rules = validationRules[name];
    if (!rules) return {};
    
    const newErrors = {};
    if (rules.required && !value) {
      newErrors[name] = `${name} is required`;
    }
    // Add more validation rules...
    return newErrors;
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, ...validate(name, value) }));
  };
  
  const handleSubmit = (onSubmit) => (e) => {
    e.preventDefault();
    let newErrors = {};
    Object.keys(values).forEach(key => {
      newErrors = { ...newErrors, ...validate(key, values[key]) };
    });
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      onSubmit(values);
    }
  };
  
  return { values, errors, handleChange, handleSubmit };
}

// Using Validation Hook
function FormWithValidationHook() {
  const { values, errors, handleChange, handleSubmit } = useFormValidation(
    { email: '', password: '' },
    {
      email: { required: true },
      password: { required: true, minLength: 6 }
    }
  );
  
  const onSubmit = (formData) => {
    console.log('Form submitted:', formData);
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        name="email"
        value={values.email}
        onChange={handleChange}
        placeholder="Email"
      />
      {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}
      <input
        name="password"
        type="password"
        value={values.password}
        onChange={handleChange}
        placeholder="Password"
      />
      {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}
      <button type="submit">Submit</button>
    </form>
  );
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Event handling: camelCase, pass functions
 * 2. Synthetic events: cross-browser compatible
 * 3. preventDefault: stop default behavior
 * 4. stopPropagation: stop event bubbling
 * 5. Controlled forms: React manages state
 * 6. Uncontrolled forms: DOM manages state
 * 7. Validation: client-side, real-time, custom rules
 * 8. Form validation: required, pattern, length, custom
 * 
 * BEST PRACTICES:
 * - Use controlled components for forms
 * - Validate on change and submit
 * - Show clear error messages
 * - Disable submit button when invalid
 * - Use custom hooks for reusable validation
 * 
 * NEXT STEPS:
 * - Learn React Router
 * - Understand Error Handling
 */

export {
  BasicEventHandler,
  InlineEventHandler,
  EventWithParameters,
  MultipleEvents,
  EventObject,
  PreventDefaultExample,
  StopPropagationExample,
  TargetVsCurrentTarget,
  NativeEventExample,
  ControlledForm,
  UncontrolledForm,
  MultipleInputTypes,
  DynamicFormFields,
  BasicValidation,
  RealTimeValidation,
  CustomValidation,
  useFormValidation,
  FormWithValidationHook
};
