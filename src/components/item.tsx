// Small wrapper type to render either an Experience or a Section
// Used to have a homogeneous type for the DraggableList

import React from "react";
import { SectionHeader } from "../schema";
import { Experience } from "../schema";
import { SectionHeaderComponent } from "./section";
import { ExperienceComponent } from "./experience";

interface Props {
    item: { id: number, value: SectionHeader | Experience },
    commonProps: {
        editable: boolean,
        change: (val: any, idx: number) => void,
        delete: (idx: number) => void,
    }
    dragHandleProps: object;
}

class ItemComponent extends React.Component<Props> {
    props: Props;
    constructor(props: Props) {
        super(props)
        this.props = props;
    }
    render() {
        if ("header" in this.props.item.value) {
            return <SectionHeaderComponent {...this.props} item={{ id: this.props.item.id, header: this.props.item.value as SectionHeader }} ></SectionHeaderComponent>;
        }
        else {
            return <ExperienceComponent {...this.props} item={{ id: this.props.item.id, exp: this.props.item.value as Experience }} ></ExperienceComponent>;
        }
    }

}
export { ItemComponent };