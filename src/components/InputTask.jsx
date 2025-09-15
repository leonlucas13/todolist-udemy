import { Select, Input, Button, Grid, Icon, Header } from 'semantic-ui-react'
import { useState } from 'react';
import  { v4 as uuidv4 } from 'uuid';

const options = [
    { key: 'deporte', text: 'Deporte', value: 'deporte' },
    { key: 'casa', text: 'Casa', value: 'casa' },
    { key: 'oficina', text: 'Oficina', value: 'oficina' },
    { key: 'casa', text: 'Casa', value: 'casa' },
    { key: 'otra', text: 'Otra', value: 'otra' },
]

export default function InputTask(props) {

    const [task, setTask] = useState({
        idTask: '',
        taskName: '',
        categoryTask: ''
    });

    const [error, setError] = useState(false);

    const { createTask } = props;

    const onChangeTask = (e) => {
        setTask({
            ...task,
            [e.target.name]: e.target.value,
        });

    };

    const onChangeCategoryTask = (e, data) => {
        setTask({
            ...task,
            [data.name]: data.value,
        });
    };

    const onSubmitTask = (e) => {
        //que no recargue la pagina
        e.preventDefault();

        //validacion
        if (task.taskName.trim() === '' || task.categoryTask.trim() === '') {
            setError(true);
            return;
        }
        //eliminar el mensaje previo
        setError(false);

        // asignar un id instalar el paquete uuid npm i uuid
        task.idTask = uuidv4();
        console.log(task.idTask);

        //crear la tarea
        createTask(task);

        //limpiar los inputs
        setTask({
            idTask: '',
            taskName: '',
            categoryTask: ''
        });

    };
    return (

        <>
            <Grid centered columns={2}>
                <Input type='text' action>
                    <Input placeholder='Nueva Tarea...'
                        size='small'
                        icon='add'
                        iconPosition='left'
                        name='taskName'
                        value={task.taskName}
                        onChange={onChangeTask}
                    />
                    <Select compact options={options}
                        placeholder='Categoria'
                        className='select-form-task'
                        name='categoryTask'
                        value={task.categoryTask}
                        onChange={onChangeCategoryTask} />
                    <Button type='submit' color='violet' onClick={onSubmitTask}>Añadir Tarea</Button>
                </Input>

            </Grid>
            {error && (
                <Grid centered >
                    <Header as='h4' color='red' className='alert-error-form' >
                        <Icon name='close' />
                        <Header.Content>La tarea es Obligatoria</Header.Content>
                        <Icon name='close' />
                    </Header>
                </Grid>
            )}
        </>
    )
};