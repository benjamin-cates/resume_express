import { SectionHeader } from "../schema";
import "./style/section.css";
import React, { useState } from "react";
import { icons } from "./icons";

interface Props {
  item: { id: number, header: SectionHeader };
  commonProps: {
    editable: boolean,
    change: (val: any, idx: number) => void,
  }
  dragHandleProps: object;
}

const SectionHeaderComponent: React.FC<Props> = (props: Props) => {
  const [editing, setEditing] = useState(false);
  const { item, dragHandleProps, commonProps: { editable, change } } = props;
  return (
    <div>
      <div style={{ position: "relative" }}>
        {editable && <button onClick={(e) => {
          setEditing(!editing);
          e.stopPropagation();
        }} className="edit_button">{icons.edit}</button>}
        {dragHandleProps && (
          <div {...dragHandleProps} className="drag_handle" onClick={(e) => e.stopPropagation()}>
            ⠿&nbsp;
          </div>
        )}
        <div
          className={editable && "section_header" || "section_header locked"}
          id={(item as any).random_idx}
        >
          {item.header.header}
        </div>
      </div>
    </div>);

}
/*{
      reorder_exp && (
        <DraggableList<Experience, unknown, any>
          list={item.exps}
          itemKey={"random_idx"}
          constrainDrag={true}
          commonProps={{ activate }}
          padding={0}
          onMoveEnd={reorder_exp}
          template={ExperienceComponent}
        />
      )
    }
    {
      !reorder_exp &&
      item.exps.map((val) => (
        <ExperienceComponent
          key={(val as any).random_idx}
          item={val}
          commonProps={{ activate }}
          dragHandleProps={null as any}
        />
      ))
    }*/

export { SectionHeaderComponent };
