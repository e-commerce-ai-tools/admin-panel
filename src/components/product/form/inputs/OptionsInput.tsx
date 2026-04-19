import { Button, Form, Input, Row, Space, InputNumber } from "antd";
import React from "react";
import { notEmptyArrayValidator } from "../../../../utils/validators/array.validator";
import { DeleteOutlined, DragOutlined, PlusOutlined } from "@ant-design/icons";
import { requiredValidator } from "../../../../utils/validators/common.validator";
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";

const OptionsInput: React.FC = () => {
  const form = Form.useFormInstance();
  return (
    <Form.List
      name="options"
      rules={[notEmptyArrayValidator("Продукція повинна містити хоч би 1 опцію")]}
    >
      {(fields, { add, remove, move }, { errors }) => (
        <DragDropContext
          onDragEnd={(result) =>
            result.destination && move(result.source.index, result.destination.index)
          }
        >
          <Droppable droppableId="droppable">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef}>
                {fields.map(({ key, name, ...field }) => (
                  <Draggable key={key} draggableId={key.toString()} index={name}>
                    {(provided) => (
                      <div ref={provided.innerRef} {...provided.draggableProps}>
                        <Row key={key} justify="space-between" align="middle">
                          <Form.Item
                            {...field}
                            label="Назва опції"
                            name={[name, "name"]}
                            rules={[requiredValidator("Назва опції")]}
                            style={{ width: "calc(50% - 86px)" }}
                          >
                            <Input placeholder="Назва опції.." />
                          </Form.Item>

                          <Form.Item
                            {...field}
                            label="Кількість на складі"
                            name={[name, "warehouse"]}
                            rules={[requiredValidator("Кількість на складі")]}
                            style={{ width: "calc(50% - 86px)" }}
                          >
                            <InputNumber min={0} style={{ width: "100%" }} placeholder="Кількість" />
                          </Form.Item>

                          <Space>
                            <Button
                              shape="circle"
                              icon={<DragOutlined />}
                              {...provided.dragHandleProps}
                            />
                            <Button
                              danger
                              shape="circle"
                              disabled={form.getFieldValue(["options", name, "id"])}
                              onClick={() => remove(name)}
                              icon={<DeleteOutlined />}
                            />
                          </Space>
                        </Row>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>

          <Button type="dashed" onClick={() => add({})} block icon={<PlusOutlined />}>
            Додати опцію
          </Button>

          <Form.ErrorList errors={errors} />
        </DragDropContext>
      )}
    </Form.List>
  );
};

export default OptionsInput;
