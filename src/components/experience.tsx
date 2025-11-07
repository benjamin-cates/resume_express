import React, { useState } from "react";
import { Experience } from "../schema";

import "./style/experience.css";
import { icons } from "./icons";

interface Props {
  item: { id: number, exp: Experience },
  commonProps: {
    editable: boolean,
    change: (val: any, idx: number) => void,
    del: (val: any) => void,
  };
  dragHandleProps: object;
}

const ExperienceComponent: React.FC<Props> = (props: Props) => {
  const [editing, setEditing] = useState(false);
  const { item: { id, exp }, commonProps: { editable, change, del }, dragHandleProps } = props;
  let time_str = "";
  if (exp.start) time_str += exp.start.toUpperCase();
  if (exp.start && exp.end) time_str += " to ";
  if (exp.end) time_str += exp.end.toUpperCase();
  return (
    <div
      className={(dragHandleProps || exp.hidden) && "experience" || "experience locked"}
      id={"a" + (exp as any).random_idx.toString().replace(".", "")}
    >
      {editable && <button
        onClick={(e) => {
          setEditing(!editing);
          e.stopPropagation();
        }}
        className={editing ? "edit_button" : "edit_button editing"}>{editing ? icons.check : icons.edit}</button>}
      <div className="experience_header">
        <div className="title_wrapper">
          {exp.title && dragHandleProps && editable && (
            <div {...dragHandleProps} className="drag_handle" onClick={(e) => e.stopPropagation()}>
              ⠿&nbsp;
            </div>
          )}
          <div className="title">{exp.title}</div>
          {exp.title && exp.subtitle && <div>&nbsp;|&nbsp;</div>}
          <div className="subtitle">{exp.subtitle}</div>
        </div>
        <div className="experience_time">{time_str}</div>
      </div>
      {Array.isArray(exp.body) && (
        <ul className="body_list">
          {exp.body.map((val, idx) => (
            <li key={idx}>{val}</li>
          ))}
        </ul>
      )}
      {!Array.isArray(exp.body) && (
        <div className="body">
          {!exp.title && dragHandleProps && editable && (
            <span {...dragHandleProps} className="drag_handle" onClick={(e) => e.stopPropagation()}>
              ⠿&nbsp;
            </span>
          )}
          {exp.body}
        </div>
      )}
    </div>);
}

export { ExperienceComponent };
