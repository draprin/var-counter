import * as vscode from 'vscode';

// Функция для подсчета переменных в C++
function countVariablesInCPP(text: string): number {
    let count = 0;
    
    // Шаблоны для поиска переменных в C++
    const patterns = [
        /\b(int|double|float|char|bool|string|auto)\s+(\w+)\s*[;=]?/g,  // int x; double y = 5;
        /\b(const)\s+(int|double|float|char|bool|string)\s+(\w+)/g,      // const int MAX_SIZE
        /\b(class|struct)\s+(\w+)/g,                                    // class MyClass
        /\b(void|int|double|float|char|bool)\s+(\w+)\s*\(/g,            // void functionName(
    ];

    for (const pattern of patterns) {
        const matches = text.matchAll(pattern);
        for (const match of matches) {
            count++;
            console.log(`Найдена переменная: ${match[2] || match[1]}`);
        }
    }

    return count;
}

// Главная функция плагина
export function activate(context: vscode.ExtensionContext) {
    console.log('Плагин запущен!');

    // Создаем команду
    let disposable = vscode.commands.registerCommand('variable-counter.countVariables', () => {
        // Получаем открытый файл
        const editor = vscode.window.activeTextEditor;
        
        if (!editor) {
            vscode.window.showWarningMessage('Сначала файл!');
            return;
        }

        // Проверяем что файл C++
        const document = editor.document;
        const fileName = document.fileName.toLowerCase();
        if (!fileName.endsWith('.cpp') && 
            !fileName.endsWith('.h') && 
            !fileName.endsWith('.hpp') &&
            !fileName.endsWith('.c')) {
            vscode.window.showWarningMessage('Откройте файл C++ (.cpp, .h, .hpp, .c)');
            return;
        }

        // Берем текст из файла
        const text = document.getText();

        // Считаем переменные
        const variableCount = countVariablesInCPP(text);

        // Показываем результат
        vscode.window.showInformationMessage(`В C++ файле найдено переменных: ${variableCount}`);
    });

    context.subscriptions.push(disposable);
}

// Функция при выключении
export function deactivate() {}