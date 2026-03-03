import { Button, Input } from "antd"
import { Caption, CustomSelect, CustomTable, QueryPATH } from "../../components"
import { MoreOutlined, PlusCircleOutlined } from "@ant-design/icons"
import { GetAll } from "../../services";
import { useCookies } from "react-cookie";
import { useState } from "react";
import { debounce } from "../../hooks";
import { useNavigate } from "react-router-dom";

const Students = ({  title }: {  title?: string }) => {
  const navigate = useNavigate()
  const [cookies] = useCookies(['token'])
  const columns = [
    {
      title: 'ID',
      dataIndex: 'id'
    },
    {
      title: 'First Name',
      dataIndex: 'firstName'
    },
    {
      title: 'Last Name',
      dataIndex: 'lastName'
    },
    {
      title: 'Stacks name',
      dataIndex: "stackName"
    },
    {
      title: 'Email',
      dataIndex: 'email'
    },

    {
      title: 'Phone',
      dataIndex: 'phone'
    },
    {
      title: 'Actions',
      dataIndex: 'actions'
    } 

  ];
  const [stackId, setStackId] = useState<number | string | null>(null)
  const [teacherId, setTeacherId] = useState<number | string | null>(null)
  const [search, setSearch] = useState<string>("")
  const name = debounce(search, 1000)
  const { data = [], isLoading } = GetAll([name,stackId,teacherId], "/students", cookies.token, QueryPATH.students, { name, stackId, teacherId })

  
  const Students = (data ?? []).map((item, index) => ({
    ...item,
    key: index + 1,
    stackName: item.stacks ? item.stacks.map((s: { name: string }) => s.name).join(", ") : "",
    teacherName: `${item.teacher?.firstName} ${item.teacher?.lastName}`,
    actions: <Button onClick={() => navigate(`/students/${item.id}`)} type="primary" icon={<MoreOutlined />} />
  }))
  return (
    <div className="p-5">
      <Caption icon={<PlusCircleOutlined />} count={Students.length} title={`Students ${title ? title : ""}`} />
      <div className="flex gap-3 my-5">
        <Input onChange={(e) => setSearch(e.target.value)} className="w-70!" size="large" allowClear placeholder="Search  by Student name" />
        <CustomSelect value={stackId} setValue={setStackId} params={{stackId}} queryKey={QueryPATH.stacks}  requestTitle="/stacks" />
        <CustomSelect value={teacherId} setValue={setTeacherId} params={{teacherId}} queryKey={QueryPATH.teachers}  requestTitle="/teachers" />
      </div>
      <CustomTable loading={isLoading} columns={columns} data={Students} />
    </div>
  )
}

export default Students 
